import { BadGatewayException, Injectable } from '@nestjs/common';
import { createHash, randomBytes } from 'crypto';
import { lookup } from 'dns/promises';
import { createSocket, Socket } from 'dgram';
import { networkInterfaces } from 'os';

export type PishgamanSipTestConfig = {
  host: string;
  port: number;
  username: string;
  password: string;
  timeoutMs: number;
};

export type PishgamanSipTestResult = {
  success: true;
  message: string;
  latencyMs: number;
  responseCode: number;
  server?: string;
};

type SipResponse = {
  code: number;
  reason: string;
  headers: Record<string, string>;
  raw: string;
};

type DigestChallenge = {
  realm: string;
  nonce: string;
  algorithm?: string;
  qop?: string;
  opaque?: string;
};

@Injectable()
export class PishgamanSipService {
  async testRegistration(
    config: PishgamanSipTestConfig,
  ): Promise<PishgamanSipTestResult> {
    const startedAt = Date.now();
    const host = config.host.trim();
    const username = this.safeHeaderValue(config.username);
    const password = config.password;

    if (!host || !username || !password) {
      throw new BadGatewayException(
        'Host، Username و Password برای تست SIP الزامی است',
      );
    }

    let resolvedAddress: string;

    try {
      const resolved = await lookup(host, { family: 4 });
      resolvedAddress = resolved.address;
    } catch (error) {
      throw new BadGatewayException(
        `نام سرور SIP قابل Resolve نیست: ${this.errorMessage(error)}`,
      );
    }

    const socket = createSocket('udp4');

    try {
      await this.bindSocket(socket);

      const localAddress = this.resolveLocalAddress();
      const localPort = socket.address().port;
      const callId = `${this.randomToken(16)}@foundrycrm`;
      const fromTag = this.randomToken(8);
      const uri = `sip:${host}`;
      const aor = `sip:${username}@${host}`;

      const firstRequest = this.buildRegister({
        host,
        port: config.port,
        username,
        uri,
        aor,
        callId,
        fromTag,
        localAddress,
        localPort,
        cseq: 1,
      });

      const firstResponsePromise = this.waitForResponse(
        socket,
        Math.max(1000, config.timeoutMs),
      );

      await this.send(socket, firstRequest, config.port, resolvedAddress);

      const firstResponse = await firstResponsePromise;

      if (firstResponse.code === 200) {
        return {
          success: true,
          message: 'ثبت SIP پیشگامان با موفقیت پاسخ داد',
          latencyMs: Date.now() - startedAt,
          responseCode: firstResponse.code,
          server: firstResponse.headers.server,
        };
      }

      if (firstResponse.code !== 401 && firstResponse.code !== 407) {
        throw new BadGatewayException(this.describeSipFailure(firstResponse));
      }

      const challengeHeader =
        firstResponse.code === 407
          ? firstResponse.headers['proxy-authenticate']
          : firstResponse.headers['www-authenticate'];

      if (!challengeHeader) {
        throw new BadGatewayException(
          `سرور SIP پاسخ ${firstResponse.code} داد ولی Digest Challenge ارسال نکرد`,
        );
      }

      const challenge = this.parseDigestChallenge(challengeHeader);
      const authorization = this.buildDigestAuthorization({
        challenge,
        username,
        password,
        method: 'REGISTER',
        uri,
      });

      const authenticatedRequest = this.buildRegister({
        host,
        port: config.port,
        username,
        uri,
        aor,
        callId,
        fromTag,
        localAddress,
        localPort,
        cseq: 2,
        authorizationHeader:
          firstResponse.code === 407
            ? `Proxy-Authorization: ${authorization}`
            : `Authorization: ${authorization}`,
      });

      const finalResponsePromise = this.waitForResponse(
        socket,
        Math.max(1000, config.timeoutMs),
      );

      await this.send(
        socket,
        authenticatedRequest,
        config.port,
        resolvedAddress,
      );

      const finalResponse = await finalResponsePromise;

      if (finalResponse.code !== 200) {
        throw new BadGatewayException(this.describeSipFailure(finalResponse));
      }

      return {
        success: true,
        message: 'احراز هویت SIP پیشگامان با موفقیت انجام شد',
        latencyMs: Date.now() - startedAt,
        responseCode: finalResponse.code,
        server: finalResponse.headers.server,
      };
    } catch (error) {
      if (error instanceof BadGatewayException) {
        throw error;
      }

      throw new BadGatewayException(
        `تست SIP پیشگامان ناموفق بود: ${this.errorMessage(error)}`,
      );
    } finally {
      try {
        socket.close();
      } catch {
        // socket already closed
      }
    }
  }

  private buildRegister(input: {
    host: string;
    port: number;
    username: string;
    uri: string;
    aor: string;
    callId: string;
    fromTag: string;
    localAddress: string;
    localPort: number;
    cseq: number;
    authorizationHeader?: string;
  }): string {
    const branch = `z9hG4bK-${this.randomToken(12)}`;
    const contactHost = input.localAddress.includes(':')
      ? `[${input.localAddress}]`
      : input.localAddress;

    const lines = [
      `REGISTER ${input.uri} SIP/2.0`,
      `Via: SIP/2.0/UDP ${contactHost}:${input.localPort};branch=${branch};rport`,
      'Max-Forwards: 70',
      `From: <${input.aor}>;tag=${input.fromTag}`,
      `To: <${input.aor}>`,
      `Call-ID: ${input.callId}`,
      `CSeq: ${input.cseq} REGISTER`,
      `Contact: <sip:${input.username}@${contactHost}:${input.localPort};transport=udp>`,
      'Expires: 60',
      'User-Agent: FoundryCRM/1.0',
    ];

    if (input.authorizationHeader) {
      lines.push(input.authorizationHeader);
    }

    lines.push('Content-Length: 0', '', '');

    return lines.join('\r\n');
  }

  private waitForResponse(
    socket: Socket,
    timeoutMs: number,
  ): Promise<SipResponse> {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        cleanup();
        reject(
          new BadGatewayException('سرور SIP در زمان تعیین‌شده پاسخی نداد'),
        );
      }, timeoutMs);

      const onMessage = (message: Buffer) => {
        const raw = message.toString('utf8');
        const parsed = this.parseSipResponse(raw);

        if (!parsed) {
          return;
        }

        cleanup();
        resolve(parsed);
      };

      const onError = (error: Error) => {
        cleanup();
        reject(
          new BadGatewayException(
            `خطای UDP در ارتباط با SIP: ${error.message}`,
          ),
        );
      };

      const cleanup = () => {
        clearTimeout(timeout);
        socket.off('message', onMessage);
        socket.off('error', onError);
      };

      socket.on('message', onMessage);
      socket.on('error', onError);
    });
  }

  private parseSipResponse(raw: string): SipResponse | null {
    const lines = raw.split(/\r?\n/);
    const statusLine = lines[0]?.trim();
    const match = statusLine?.match(/^SIP\/2\.0\s+(\d{3})\s*(.*)$/i);

    if (!match) return null;

    const headers: Record<string, string> = {};

    for (const line of lines.slice(1)) {
      const separator = line.indexOf(':');
      if (separator <= 0) continue;

      const key = line.slice(0, separator).trim().toLowerCase();
      const value = line.slice(separator + 1).trim();

      if (key && !headers[key]) {
        headers[key] = value;
      }
    }

    return {
      code: Number(match[1]),
      reason: match[2]?.trim() || '',
      headers,
      raw,
    };
  }

  private parseDigestChallenge(header: string): DigestChallenge {
    const payload = header.replace(/^\s*Digest\s+/i, '');
    const params: Record<string, string> = {};

    const regex = /([a-zA-Z0-9_-]+)\s*=\s*(?:"([^"]*)"|([^,\s]+))/g;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(payload))) {
      params[match[1].toLowerCase()] = match[2] ?? match[3] ?? '';
    }

    if (!params.realm || !params.nonce) {
      throw new BadGatewayException(
        'Digest Challenge دریافتی از سرور SIP ناقص است',
      );
    }

    return {
      realm: params.realm,
      nonce: params.nonce,
      algorithm: params.algorithm,
      qop: params.qop,
      opaque: params.opaque,
    };
  }

  private buildDigestAuthorization(input: {
    challenge: DigestChallenge;
    username: string;
    password: string;
    method: string;
    uri: string;
  }): string {
    const algorithm = (input.challenge.algorithm || 'MD5').toUpperCase();

    if (algorithm !== 'MD5' && algorithm !== 'MD5-SESS') {
      throw new BadGatewayException(
        `الگوریتم Digest سرور SIP پشتیبانی نمی‌شود: ${algorithm}`,
      );
    }

    const hash = (value: string) =>
      createHash('md5').update(value, 'utf8').digest('hex');

    const cnonce = this.randomToken(12);
    const nc = '00000001';

    let ha1 = hash(
      `${input.username}:${input.challenge.realm}:${input.password}`,
    );

    if (algorithm === 'MD5-SESS') {
      ha1 = hash(`${ha1}:${input.challenge.nonce}:${cnonce}`);
    }

    const ha2 = hash(`${input.method}:${input.uri}`);

    const advertisedQop = (input.challenge.qop || '')
      .split(',')
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean);

    const qop = advertisedQop.includes('auth') ? 'auth' : undefined;

    const response = qop
      ? hash(`${ha1}:${input.challenge.nonce}:${nc}:${cnonce}:${qop}:${ha2}`)
      : hash(`${ha1}:${input.challenge.nonce}:${ha2}`);

    const parts = [
      `Digest username="${this.escapeQuoted(input.username)}"`,
      `realm="${this.escapeQuoted(input.challenge.realm)}"`,
      `nonce="${this.escapeQuoted(input.challenge.nonce)}"`,
      `uri="${this.escapeQuoted(input.uri)}"`,
      `response="${response}"`,
      `algorithm=${algorithm}`,
    ];

    if (input.challenge.opaque) {
      parts.push(`opaque="${this.escapeQuoted(input.challenge.opaque)}"`);
    }

    if (qop) {
      parts.push(`qop=${qop}`, `nc=${nc}`, `cnonce="${cnonce}"`);
    }

    return parts.join(', ');
  }

  private describeSipFailure(response: SipResponse): string {
    const suffix = response.reason ? ` ${response.reason}` : '';

    if (response.code === 403) {
      return `سرور SIP اطلاعات ورود را رد کرد (${response.code}${suffix})`;
    }

    if (response.code === 404) {
      return `اکانت SIP روی سرور پیدا نشد (${response.code}${suffix})`;
    }

    if (response.code === 408) {
      return `درخواست SIP Timeout شد (${response.code}${suffix})`;
    }

    if (response.code >= 500) {
      return `سرور SIP خطای سرویس داد (${response.code}${suffix})`;
    }

    return `ثبت SIP موفق نبود (${response.code}${suffix})`;
  }

  private bindSocket(socket: Socket): Promise<void> {
    return new Promise((resolve, reject) => {
      const onError = (error: Error) => {
        socket.off('listening', onListening);
        reject(error);
      };

      const onListening = () => {
        socket.off('error', onError);
        resolve();
      };

      socket.once('error', onError);
      socket.once('listening', onListening);
      socket.bind(0, '0.0.0.0');
    });
  }

  private send(
    socket: Socket,
    payload: string,
    port: number,
    address: string,
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      socket.send(Buffer.from(payload, 'utf8'), port, address, (error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });
  }

  private resolveLocalAddress(): string {
    const interfaces = networkInterfaces();

    for (const entries of Object.values(interfaces)) {
      for (const entry of entries || []) {
        if (
          entry.family === 'IPv4' &&
          !entry.internal &&
          !entry.address.startsWith('169.254.')
        ) {
          return entry.address;
        }
      }
    }

    return '127.0.0.1';
  }

  private randomToken(bytes: number): string {
    return randomBytes(bytes).toString('hex');
  }

  private safeHeaderValue(value: string): string {
    return String(value)
      .replace(/[\r\n]/g, '')
      .trim();
  }

  private escapeQuoted(value: string): string {
    return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  }

  private errorMessage(error: unknown): string {
    if (typeof error === 'object' && error !== null && 'message' in error) {
      return String((error as { message?: unknown }).message || '');
    }

    return 'خطای نامشخص';
  }
}
