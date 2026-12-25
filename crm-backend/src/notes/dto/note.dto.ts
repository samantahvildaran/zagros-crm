import {
  ArrayMaxSize,
  IsArray,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
export class CreateNoteDto {
  @IsString() @MinLength(1) @MaxLength(250) title: string;
  @IsOptional() @IsString() @MaxLength(20000) body?: string;
  @IsOptional()
  @IsIn(['amber', 'emerald', 'sky', 'rose', 'violet', 'slate'])
  color?: string;
  @IsOptional() @IsArray() @ArrayMaxSize(20) tags?: string[];
  @IsOptional() @IsArray() @ArrayMaxSize(100) checklist?: unknown[];
}
export class UpdateNoteDto extends PartialType(CreateNoteDto) {}
