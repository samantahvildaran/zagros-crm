import { BadGatewayException, Injectable } from '@nestjs/common';
import { Socket } from 'net';

export type AsteriskAmiTestConfig = {
  host: string;
  port: number;
  username: string;
  secret: string;
  timeoutMs: number;
};

export type AsteriskAmiTestResult = {
  success: true;
  message: string;
  latencyMs: number;
};

export type AsteriskAmiOriginateConfig = AsteriskAmiTestConfig & {
  extension: string;
  destination: string;
  channelTechnology: 'PJSIP' | 'SIP';
  context: string;
};

export type AsteriskAmiOriginateResult = {
  success: true;
  queued: true;
  actionId: string;
  message: string;
};

@Injectable()
export class AsteriskAmiService {
  async testConnection(
    config: AsteriskAmiTestConfig,
  ): Promise<AsteriskAmiTestResult> {
    const startedAt = Date.now();

    return new Promise<AsteriskAmiTestResult>((resolve, reject) => {
      const socket = new Socket();
      let settled = false;
      let buffer = '';

      const cleanup = () => {
        socket.removeAllListeners();
        if (!socket.destroyed) socket.destroy();
      };

      const fail = (message: string) => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new BadGatewayException(message));
      };

      const succeed = () => {
        if (settled) return;
        settled = true;

        try {
          socket.write('Action: Logoff\r\n\r\n');
        } catch {
          // اتصال قبلاً بسته شده است.
        }

        const latencyMs = Date.now() - startedAt;
        cleanup();

        resolve({
          success: true,
          message: 'اتصال به Asterisk AMI با موفقیت برقرار شد',
          latencyMs,
        });
      };

      socket.setTimeout(config.timeoutMs);

      socket.once('timeout', () => {
        fail('زمان اتصال به Asterisk AMI به پایان رسید');
      });

      socket.once('error', (error) => {
        fail(`خطا در اتصال به Asterisk AMI: ${error.message}`);
      });

      socket.once('close', () => {
        if (!settled) {
          fail('اتصال Asterisk AMI قبل از تکمیل احراز هویت بسته شد');
        }
      });

      socket.on('data', (chunk) => {
        buffer += chunk.toString('utf8');
        let separatorIndex = buffer.indexOf('\r\n\r\n');

        while (separatorIndex !== -1) {
          const frame = buffer.slice(0, separatorIndex);
          buffer = buffer.slice(separatorIndex + 4);
          const parsed = this.parseFrame(frame);
          const response = parsed.Response?.toLowerCase();

          if (response === 'success') {
            succeed();
            return;
          }

          if (response === 'error') {
            const message =
              parsed.Message || 'نام کاربری یا Secret مربوط به AMI رد شد';
            fail(`Asterisk AMI: ${message}`);
            return;
          }

          separatorIndex = buffer.indexOf('\r\n\r\n');
        }
      });

      socket.connect(config.port, config.host, () => {
        const username = this.safeAmiValue(config.username);
        const secret = this.safeAmiValue(config.secret);
        const payload = [
          'Action: Login',
          `Username: ${username}`,
          `Secret: ${secret}`,
          'Events: off',
          `ActionID: foundry-test-${Date.now()}`,
          '',
          '',
        ].join('\r\n');

        socket.write(payload);
      });
    });
  }

  async originateCall(
    config: AsteriskAmiOriginateConfig,
  ): Promise<AsteriskAmiOriginateResult> {
    const extension = this.safeAmiValue(config.extension);
    const destination = this.safeAmiValue(config.destination);
    const context = this.safeAmiValue(config.context);
    const technology = config.channelTechnology === 'SIP' ? 'SIP' : 'PJSIP';

    if (!extension || !destination || !context) {
      throw new BadGatewayException(
        'داخلی، شماره مقصد و Dial Context برای تماس الزامی است',
      );
    }

    return new Promise<AsteriskAmiOriginateResult>((resolve, reject) => {
      const socket = new Socket();
      let settled = false;
      let buffer = '';
      let phase: 'login' | 'originate' = 'login';

      const loginActionId = `foundry-login-${Date.now()}`;
      const callActionId = `foundry-call-${Date.now()}-${Math.random()
        .toString(16)
        .slice(2, 10)}`;

      const cleanup = () => {
        socket.removeAllListeners();
        if (!socket.destroyed) socket.destroy();
      };

      const fail = (message: string) => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new BadGatewayException(message));
      };

      const succeed = () => {
        if (settled) return;
        settled = true;

        try {
          socket.write('Action: Logoff\r\n\r\n');
        } catch {
          // اتصال قبلاً بسته شده است.
        }

        cleanup();
        resolve({
          success: true,
          queued: true,
          actionId: callActionId,
          message:
            'درخواست تماس در Asterisk ثبت شد؛ ابتدا داخلی شما زنگ می‌خورد و پس از پاسخ، شماره مقصد گرفته می‌شود.',
        });
      };

      const sendOriginate = () => {
        phase = 'originate';

        const payload = [
          'Action: Originate',
          `ActionID: ${callActionId}`,
          `Channel: ${technology}/${extension}`,
          `Context: ${context}`,
          `Exten: ${destination}`,
          'Priority: 1',
          `CallerID: ${extension}`,
          'Timeout: 30000',
          'Async: true',
          '',
          '',
        ].join('\r\n');

        socket.write(payload);
      };

      socket.setTimeout(Math.max(3000, config.timeoutMs));

      socket.once('timeout', () => {
        fail('زمان درخواست تماس از Asterisk به پایان رسید');
      });

      socket.once('error', (error) => {
        fail(`خطا در ارتباط با Asterisk AMI: ${error.message}`);
      });

      socket.once('close', () => {
        if (!settled) {
          fail('اتصال Asterisk AMI قبل از ثبت تماس بسته شد');
        }
      });

      socket.on('data', (chunk) => {
        buffer += chunk.toString('utf8');
        let separatorIndex = buffer.indexOf('\r\n\r\n');

        while (separatorIndex !== -1) {
          const frame = buffer.slice(0, separatorIndex);
          buffer = buffer.slice(separatorIndex + 4);

          const parsed = this.parseFrame(frame);
          const response = parsed.Response?.toLowerCase();
          const actionId = parsed.ActionID || '';

          if (!response) {
            separatorIndex = buffer.indexOf('\r\n\r\n');
            continue;
          }

          if (phase === 'login') {
            if (response === 'error') {
              fail(`Asterisk AMI: ${parsed.Message || 'احراز هویت AMI رد شد'}`);
              return;
            }

            if (
              response === 'success' &&
              (!actionId || actionId === loginActionId)
            ) {
              sendOriginate();
            }
          } else {
            if (actionId && actionId !== callActionId) {
              separatorIndex = buffer.indexOf('\r\n\r\n');
              continue;
            }

            if (response === 'success') {
              succeed();
              return;
            }

            if (response === 'error') {
              fail(
                `Asterisk AMI: ${parsed.Message || 'درخواست Originate رد شد'}`,
              );
              return;
            }
          }

          separatorIndex = buffer.indexOf('\r\n\r\n');
        }
      });

      socket.connect(config.port, config.host, () => {
        const payload = [
          'Action: Login',
          `Username: ${this.safeAmiValue(config.username)}`,
          `Secret: ${this.safeAmiValue(config.secret)}`,
          'Events: off',
          `ActionID: ${loginActionId}`,
          '',
          '',
        ].join('\r\n');

        socket.write(payload);
      });
    });
  }

  private parseFrame(frame: string): Record<string, string> {
    const result: Record<string, string> = {};

    for (const line of frame.split(/\r?\n/)) {
      const separator = line.indexOf(':');
      if (separator <= 0) continue;

      const key = line.slice(0, separator).trim();
      const value = line.slice(separator + 1).trim();
      if (key) result[key] = value;
    }

    return result;
  }

  private safeAmiValue(value: string): string {
    return String(value)
      .replace(/[\r\n]/g, '')
      .trim();
  }
}
