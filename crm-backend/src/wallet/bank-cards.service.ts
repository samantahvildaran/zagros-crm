import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BankCard, BankCardStatus } from './entities/bank-card.entity';
import { CreateBankCardDto } from './dto/create-bank-card.dto';

@Injectable()
export class BankCardsService {
  constructor(
    @InjectRepository(BankCard)
    private readonly bankCardRepository: Repository<BankCard>,
  ) {}

  async list(userId: string): Promise<BankCard[]> {
    return this.bankCardRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async create(userId: string, dto: CreateBankCardDto): Promise<BankCard> {
    // احراز کارت به‌صورت خودکار انجام نمی‌شود؛ ادمین از پنل مدیریت
    // پس از بررسی کد ملی، کارت را تأیید یا رد می‌کند.
    const card = this.bankCardRepository.create({
      userId,
      bankKey: dto.bankKey,
      bank: dto.bank,
      cardNumber: dto.cardNumber,
      accountNumber: dto.accountNumber,
      sheba: dto.sheba,
      mobile: dto.mobile,
      nationalId: dto.nationalId,
      status: BankCardStatus.PENDING,
    });

    return this.bankCardRepository.save(card);
  }

  async update(
    userId: string,
    cardId: string,
    dto: { accountNumber?: string; sheba?: string },
  ): Promise<BankCard> {
    const card = await this.bankCardRepository.findOne({
      where: { id: cardId, userId },
    });

    if (!card) {
      throw new NotFoundException('کارت یافت نشد');
    }

    if (dto.accountNumber !== undefined) card.accountNumber = dto.accountNumber;
    if (dto.sheba !== undefined) card.sheba = dto.sheba;

    return this.bankCardRepository.save(card);
  }

  async remove(userId: string, cardId: string): Promise<void> {
    const card = await this.bankCardRepository.findOne({
      where: { id: cardId, userId },
    });

    if (!card) {
      throw new NotFoundException('کارت یافت نشد');
    }

    await this.bankCardRepository.remove(card);
  }

  // ----- عملیات مخصوص پنل ادمین -----

  async setStatus(cardId: string, status: BankCardStatus): Promise<BankCard> {
    const card = await this.bankCardRepository.findOne({
      where: { id: cardId },
    });

    if (!card) {
      throw new NotFoundException('کارت یافت نشد');
    }

    card.status = status;
    return this.bankCardRepository.save(card);
  }
}
