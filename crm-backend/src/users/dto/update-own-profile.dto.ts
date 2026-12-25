import { PickType, PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

export class UpdateOwnProfileDto extends PartialType(
  PickType(CreateUserDto, [
    'firstName',
    'familyName',
    'personType',
    'email',
    'companyNationalId',
    'registrationNumber',
    'companyPhone',
    'postalCode',
    'companyName',
    'nationalCode',
    'birthDay',
    'birthMonth',
    'birthYear',
    'businessName',
    'businessType',
    'businessActivity',
    'province',
    'city',
    'homeAddress',
    'invoiceContact',
    'companyProvince',
    'companyCity',
    'companyAddress',
  ] as const),
) {}
