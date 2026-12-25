import { Injectable } from '@nestjs/common';
import type { MessengerPlatform } from '../entities/messenger-setting.entity';
import { BaleProvider } from './bale.provider';
import type { MessengerProvider } from './messenger-provider.types';
import { RubikaProvider } from './rubika.provider';
import { TelegramProvider } from './telegram.provider';

@Injectable()
export class MessengerProviderRegistry {
  constructor(
    private readonly telegram: TelegramProvider,
    private readonly bale: BaleProvider,
    private readonly rubika: RubikaProvider,
  ) {}

  get(platform: MessengerPlatform): MessengerProvider {
    if (platform === 'telegram') {
      return this.telegram;
    }

    if (platform === 'bale') {
      return this.bale;
    }

    return this.rubika;
  }
}
