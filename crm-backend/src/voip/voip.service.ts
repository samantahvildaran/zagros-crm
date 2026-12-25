import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  AdminUpsertVoipConnectionDto,
  CreateVoipConnectionDto,
  PlaceVoipCallDto,
  TestVoipConnectionDto,
  UpdateVoipConnectionDto,
} from './dto/voip-connection.dto';
import {
  VoipChannelTechnology,
  VoipConnection,
  VoipConnectionStatus,
  VoipConnectionType,
} from './entities/voip-connection.entity';
import { AsteriskAmiService } from './services/asterisk-ami.service';
import { PishgamanSipService } from './services/pishgaman-sip.service';
import { VoipCryptoService } from './services/voip-crypto.service';

@Injectable()
export class VoipService {
  private readonly callCooldown = new Map<string, number>();

  constructor(
    @InjectRepository(VoipConnection)
    private readonly connections: Repository<VoipConnection>,
    private readonly crypto: VoipCryptoService,
    private readonly asteriskAmi: AsteriskAmiService,
    private readonly pishgamanSip: PishgamanSipService,
  ) {}

  /**
   * User panel receives only operational/sanitized status.
   * Host, username and secret never leave the backend for normal users.
   */
  async getUserStatus(userId: string) {
    const row = await this.findOperationalConnection(userId);

    if (!row) {
      return {
        configured: false,
        enabled: false,
        canCall: false,
        name: null,
        type: null,
        extensions: [],
        lastConnectionStatus: VoipConnectionStatus.NOT_TESTED,
        lastConnectedAt: null,
        message: 'VOIP توسط مدیریت تنظیم نشده است',
      };
    }

    const canCall =
      row.enabled &&
      row.outgoingEnabled &&
      row.type === VoipConnectionType.LOCAL_ASTERISK;

    return {
      configured: true,
      enabled: row.enabled,
      canCall,
      name: row.name,
      type: row.type,
      extensions: row.extensions ?? [],
      lastConnectionStatus: row.lastConnectionStatus,
      lastConnectedAt: row.lastConnectedAt,
      message:
        row.type === VoipConnectionType.PISHGAMAN_VIRTUAL
          ? 'اتصال SIP پیشگامان برای تست Registration پیکربندی شده است؛ تماس Click-to-Call نیازمند Asterisk/AMI است.'
          : canCall
            ? 'تماس خروجی فعال است'
            : 'تماس خروجی توسط مدیریت غیرفعال است',
    };
  }

  async placeCall(userId: string, dto: PlaceVoipCallDto) {
    const row = await this.findOperationalConnection(userId);

    if (!row) {
      throw new BadRequestException('VOIP توسط مدیریت تنظیم نشده است');
    }

    if (!row.enabled) {
      throw new BadRequestException('اتصال VOIP غیرفعال است');
    }

    if (!row.outgoingEnabled) {
      throw new BadRequestException('تماس خروجی VOIP غیرفعال است');
    }

    if (row.type !== VoipConnectionType.LOCAL_ASTERISK) {
      throw new BadRequestException(
        'Click-to-Call مستقیم برای اتصال SIP پیشگامان بدون PBX/AMI قابل اجرا نیست',
      );
    }

    const extension = this.normalizeDialValue(dto.extension);
    const destination = this.normalizeDialValue(dto.destination);

    if (!extension || !destination) {
      throw new BadRequestException('داخلی یا شماره مقصد معتبر نیست');
    }

    const allowedExtensions = this.normalizeExtensions(row.extensions);

    if (
      allowedExtensions.length > 0 &&
      !allowedExtensions.includes(extension)
    ) {
      throw new BadRequestException(
        'این داخلی در لیست داخلی‌های مجاز VOIP ثبت نشده است',
      );
    }

    const now = Date.now();
    const lastCallAt = this.callCooldown.get(userId) || 0;

    if (now - lastCallAt < 3000) {
      throw new BadRequestException(
        'درخواست تماس قبلی هنوز در حال پردازش است؛ چند ثانیه بعد دوباره تلاش کنید',
      );
    }

    this.callCooldown.set(userId, now);

    try {
      const result = await this.asteriskAmi.originateCall({
        host: row.host,
        port: this.resolvePort(row.type, row.port) ?? 5038,
        username: row.username,
        secret: this.crypto.decrypt(row.encryptedSecret),
        timeoutMs: row.timeoutMs,
        extension,
        destination,
        channelTechnology:
          row.channelTechnology === VoipChannelTechnology.SIP ? 'SIP' : 'PJSIP',
        context: row.dialContext || 'from-internal',
      });

      setTimeout(() => this.callCooldown.delete(userId), 3000);
      return result;
    } catch (error) {
      this.callCooldown.delete(userId);
      throw error;
    }
  }

  // ---------------------------------------------------------------------------
  // Admin-managed organization-wide connection
  // ---------------------------------------------------------------------------

  async getAdminConnection() {
    const row = await this.findAdminManaged();
    return row ? this.toAdminPublicConnection(row) : null;
  }

  async upsertAdminConnection(dto: AdminUpsertVoipConnectionDto) {
    let row = await this.findAdminManaged();

    if (!row) {
      if (
        !dto.host?.trim() ||
        !dto.username?.trim() ||
        !dto.secret?.trim() ||
        !dto.type
      ) {
        throw new BadRequestException(
          'نوع اتصال، Host، Username و Secret برای ثبت اولیه الزامی است',
        );
      }

      row = this.connections.create({
        userId: null,
        adminManaged: true,
        name: dto.name?.trim() || 'اتصال VOIP سازمان',
        type: dto.type,
        enabled: dto.enabled ?? true,
        host: dto.host.trim(),
        port: this.resolvePort(dto.type, dto.port),
        username: dto.username.trim(),
        encryptedSecret: this.crypto.encrypt(dto.secret),
        timeoutMs: dto.timeoutMs ?? 5000,
        channelTechnology: dto.channelTechnology ?? VoipChannelTechnology.PJSIP,
        dialContext: dto.dialContext?.trim() || 'from-internal',
        incomingEnabled: dto.incomingEnabled ?? true,
        outgoingEnabled: dto.outgoingEnabled ?? true,
        popupEnabled: dto.popupEnabled ?? true,
        callHistoryEnabled: dto.callHistoryEnabled ?? true,
        autoLookupCustomer: dto.autoLookupCustomer ?? true,
        allowCreateUnknownCustomer: dto.allowCreateUnknownCustomer ?? true,
        extensions: this.normalizeExtensions(dto.extensions),
        lastConnectionStatus: VoipConnectionStatus.NOT_TESTED,
        lastConnectedAt: null,
        lastError: null,
      });
    } else {
      const nextType = dto.type ?? row.type;

      if (dto.name !== undefined) row.name = dto.name.trim();
      if (dto.type !== undefined) row.type = dto.type;
      if (dto.enabled !== undefined) row.enabled = dto.enabled;
      if (dto.host !== undefined) row.host = dto.host.trim();
      if (dto.username !== undefined) row.username = dto.username.trim();
      if (dto.timeoutMs !== undefined) row.timeoutMs = dto.timeoutMs;
      if (dto.channelTechnology !== undefined) {
        row.channelTechnology = dto.channelTechnology;
      }
      if (dto.dialContext !== undefined) {
        row.dialContext = dto.dialContext.trim();
      }
      if (dto.incomingEnabled !== undefined) {
        row.incomingEnabled = dto.incomingEnabled;
      }
      if (dto.outgoingEnabled !== undefined) {
        row.outgoingEnabled = dto.outgoingEnabled;
      }
      if (dto.popupEnabled !== undefined) {
        row.popupEnabled = dto.popupEnabled;
      }
      if (dto.callHistoryEnabled !== undefined) {
        row.callHistoryEnabled = dto.callHistoryEnabled;
      }
      if (dto.autoLookupCustomer !== undefined) {
        row.autoLookupCustomer = dto.autoLookupCustomer;
      }
      if (dto.allowCreateUnknownCustomer !== undefined) {
        row.allowCreateUnknownCustomer = dto.allowCreateUnknownCustomer;
      }
      if (dto.extensions !== undefined) {
        row.extensions = this.normalizeExtensions(dto.extensions);
      }
      if (dto.port !== undefined || dto.type !== undefined) {
        row.port = this.resolvePort(
          nextType,
          dto.port !== undefined ? dto.port : row.port,
        );
      }
      if (dto.secret !== undefined && dto.secret.trim()) {
        row.encryptedSecret = this.crypto.encrypt(dto.secret.trim());
      }

      if (
        dto.type !== undefined ||
        dto.host !== undefined ||
        dto.port !== undefined ||
        dto.username !== undefined ||
        (dto.secret !== undefined && dto.secret.trim()) ||
        dto.channelTechnology !== undefined ||
        dto.dialContext !== undefined
      ) {
        row.lastConnectionStatus = VoipConnectionStatus.NOT_TESTED;
        row.lastConnectedAt = null;
        row.lastError = null;
      }
    }

    row.adminManaged = true;
    row.userId = null;

    return this.toAdminPublicConnection(await this.connections.save(row));
  }

  async removeAdminConnection() {
    const row = await this.findAdminManaged();

    if (!row) {
      throw new NotFoundException('اتصال VOIP مدیریتی یافت نشد');
    }

    await this.connections.remove(row);

    return {
      success: true,
      message: 'اتصال VOIP مدیریتی حذف شد',
    };
  }

  async testAdminStored() {
    const row = await this.findAdminManaged();

    if (!row) {
      throw new NotFoundException('اتصال VOIP مدیریتی یافت نشد');
    }

    return this.testStoredRow(row);
  }

  async testAdminDraft(dto: TestVoipConnectionDto) {
    return this.testConnection({
      type: dto.type,
      host: dto.host.trim(),
      port: this.resolvePort(dto.type, dto.port),
      username: dto.username.trim(),
      secret: dto.secret,
      timeoutMs: dto.timeoutMs ?? 5000,
    });
  }

  // ---------------------------------------------------------------------------
  // Legacy service methods kept temporarily for migration compatibility only.
  // They are no longer exposed by the normal user VOIP controller.
  // ---------------------------------------------------------------------------

  async list(userId: string) {
    const rows = await this.connections.find({
      where: { userId, adminManaged: false },
      order: { createdAt: 'DESC' },
    });

    return rows.map((row) => this.toAdminPublicConnection(row));
  }

  async getOne(userId: string, id: string) {
    return this.toAdminPublicConnection(await this.findOwned(userId, id));
  }

  async create(userId: string, dto: CreateVoipConnectionDto) {
    await this.ensureSingleConnection(userId);

    const entity = this.connections.create({
      userId,
      adminManaged: false,
      name: dto.name.trim(),
      type: dto.type,
      enabled: dto.enabled ?? true,
      host: dto.host.trim(),
      port: this.resolvePort(dto.type, dto.port),
      username: dto.username.trim(),
      encryptedSecret: this.crypto.encrypt(dto.secret),
      timeoutMs: dto.timeoutMs ?? 5000,
      channelTechnology: dto.channelTechnology ?? VoipChannelTechnology.PJSIP,
      dialContext: dto.dialContext?.trim() || 'from-internal',
      incomingEnabled: dto.incomingEnabled ?? true,
      outgoingEnabled: dto.outgoingEnabled ?? true,
      popupEnabled: dto.popupEnabled ?? true,
      callHistoryEnabled: dto.callHistoryEnabled ?? true,
      autoLookupCustomer: dto.autoLookupCustomer ?? true,
      allowCreateUnknownCustomer: dto.allowCreateUnknownCustomer ?? true,
      extensions: this.normalizeExtensions(dto.extensions),
      lastConnectionStatus: VoipConnectionStatus.NOT_TESTED,
      lastConnectedAt: null,
      lastError: null,
    });

    return this.toAdminPublicConnection(await this.connections.save(entity));
  }

  async update(userId: string, id: string, dto: UpdateVoipConnectionDto) {
    const row = await this.findOwned(userId, id);
    const nextType = dto.type ?? row.type;

    if (dto.name !== undefined) row.name = dto.name.trim();
    if (dto.type !== undefined) row.type = dto.type;
    if (dto.enabled !== undefined) row.enabled = dto.enabled;
    if (dto.host !== undefined) row.host = dto.host.trim();
    if (dto.username !== undefined) row.username = dto.username.trim();
    if (dto.timeoutMs !== undefined) row.timeoutMs = dto.timeoutMs;
    if (dto.channelTechnology !== undefined) {
      row.channelTechnology = dto.channelTechnology;
    }
    if (dto.dialContext !== undefined) row.dialContext = dto.dialContext.trim();
    if (dto.incomingEnabled !== undefined)
      row.incomingEnabled = dto.incomingEnabled;
    if (dto.outgoingEnabled !== undefined)
      row.outgoingEnabled = dto.outgoingEnabled;
    if (dto.popupEnabled !== undefined) row.popupEnabled = dto.popupEnabled;
    if (dto.callHistoryEnabled !== undefined) {
      row.callHistoryEnabled = dto.callHistoryEnabled;
    }
    if (dto.autoLookupCustomer !== undefined) {
      row.autoLookupCustomer = dto.autoLookupCustomer;
    }
    if (dto.allowCreateUnknownCustomer !== undefined) {
      row.allowCreateUnknownCustomer = dto.allowCreateUnknownCustomer;
    }
    if (dto.extensions !== undefined) {
      row.extensions = this.normalizeExtensions(dto.extensions);
    }
    if (dto.port !== undefined || dto.type !== undefined) {
      row.port = this.resolvePort(
        nextType,
        dto.port !== undefined ? dto.port : row.port,
      );
    }
    if (dto.secret !== undefined && dto.secret.trim()) {
      row.encryptedSecret = this.crypto.encrypt(dto.secret.trim());
    }

    return this.toAdminPublicConnection(await this.connections.save(row));
  }

  async remove(userId: string, id: string) {
    const row = await this.findOwned(userId, id);
    await this.connections.remove(row);
    return { success: true, message: 'اتصال VOIP حذف شد' };
  }

  async testStored(userId: string, id: string) {
    return this.testStoredRow(await this.findOwned(userId, id));
  }

  private async testStoredRow(row: VoipConnection) {
    try {
      const result = await this.testConnection({
        type: row.type,
        host: row.host,
        port: this.resolvePort(row.type, row.port),
        username: row.username,
        secret: this.crypto.decrypt(row.encryptedSecret),
        timeoutMs: row.timeoutMs,
      });

      row.lastConnectionStatus = VoipConnectionStatus.CONNECTED;
      row.lastConnectedAt = new Date();
      row.lastError = null;
      await this.connections.save(row);

      return {
        ...result,
        connection: this.toAdminPublicConnection(row),
      };
    } catch (error) {
      row.lastConnectionStatus = VoipConnectionStatus.FAILED;
      row.lastConnectedAt = null;
      row.lastError = this.errorMessage(error);
      await this.connections.save(row);
      throw error;
    }
  }

  private testConnection(input: {
    type: VoipConnectionType;
    host: string;
    port: number | null;
    username: string;
    secret: string;
    timeoutMs: number;
  }) {
    if (input.type === VoipConnectionType.PISHGAMAN_VIRTUAL) {
      return this.pishgamanSip.testRegistration({
        host: input.host,
        port: input.port ?? 5060,
        username: input.username,
        password: input.secret,
        timeoutMs: input.timeoutMs,
      });
    }

    return this.asteriskAmi.testConnection({
      host: input.host,
      port: input.port ?? 5038,
      username: input.username,
      secret: input.secret,
      timeoutMs: input.timeoutMs,
    });
  }

  private async findAdminManaged(): Promise<VoipConnection | null> {
    return this.connections.findOne({
      where: { adminManaged: true },
      order: { updatedAt: 'DESC' },
    });
  }

  private async findOperationalConnection(
    userId: string,
  ): Promise<VoipConnection | null> {
    const managed = await this.findAdminManaged();
    if (managed) return managed;

    // Temporary fallback for installations that had a user-owned VOIP row
    // before the admin-managed migration.
    return this.connections.findOne({
      where: { userId, adminManaged: false },
      order: { updatedAt: 'DESC' },
    });
  }

  private async findOwned(userId: string, id: string): Promise<VoipConnection> {
    const row = await this.connections.findOne({
      where: { id, userId, adminManaged: false },
    });

    if (!row) {
      throw new NotFoundException('اتصال VOIP یافت نشد');
    }

    return row;
  }

  private async ensureSingleConnection(userId: string) {
    const existing = await this.connections.findOne({
      where: { userId, adminManaged: false },
    });

    if (existing) {
      throw new ConflictException(
        'برای هر حساب فقط یک اتصال VOIP قابل ثبت است',
      );
    }
  }

  private resolvePort(
    type: VoipConnectionType,
    port?: number | null,
  ): number | null {
    if (port !== undefined && port !== null) return port;
    if (type === VoipConnectionType.LOCAL_ASTERISK) return 5038;
    if (type === VoipConnectionType.PISHGAMAN_VIRTUAL) return 5060;
    return null;
  }

  private normalizeExtensions(values?: string[]): string[] {
    if (!values?.length) return [];

    return Array.from(
      new Set(
        values.map((value) => this.normalizeDialValue(value)).filter(Boolean),
      ),
    );
  }

  private normalizeDialValue(value: unknown): string {
    return String(value ?? '')
      .replace(/[\s()-]/g, '')
      .trim();
  }

  private toAdminPublicConnection(row: VoipConnection) {
    return {
      id: row.id,
      userId: row.userId,
      adminManaged: row.adminManaged,
      name: row.name,
      type: row.type,
      enabled: row.enabled,
      host: row.host,
      port: row.port,
      username: row.username,
      hasSecret: Boolean(row.encryptedSecret),
      timeoutMs: row.timeoutMs,
      channelTechnology: row.channelTechnology,
      dialContext: row.dialContext,
      incomingEnabled: row.incomingEnabled,
      outgoingEnabled: row.outgoingEnabled,
      popupEnabled: row.popupEnabled,
      callHistoryEnabled: row.callHistoryEnabled,
      autoLookupCustomer: row.autoLookupCustomer,
      allowCreateUnknownCustomer: row.allowCreateUnknownCustomer,
      extensions: row.extensions ?? [],
      lastConnectionStatus: row.lastConnectionStatus,
      lastConnectedAt: row.lastConnectedAt,
      lastError: row.lastError,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }

  private errorMessage(error: unknown): string {
    if (typeof error === 'object' && error !== null && 'message' in error) {
      const raw = String((error as { message?: unknown }).message || '');
      return raw.replace(/^Bad Gateway Exception:\s*/i, '');
    }

    return 'خطای نامشخص در اتصال VOIP';
  }
}
