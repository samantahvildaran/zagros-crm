import { IsString, IsOptional } from 'class-validator';

export class UpdateBankCardDto {
  @IsOptional()
  @IsString()
  accountNumber?: string;

  @IsOptional()
  @IsString()
  sheba?: string;
}
