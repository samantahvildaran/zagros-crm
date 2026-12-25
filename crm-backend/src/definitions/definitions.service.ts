import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import {
  DEFINITION_TYPES,
  Definition,
  DefinitionType,
} from './entities/definition.entity';
import { ShippingCompany } from './entities/shipping-company.entity';
import { CustomerCreditParameter } from './entities/customer-credit-parameter.entity';

@Injectable()
export class DefinitionsService {
  constructor(
    @InjectRepository(Definition)
    private readonly definitions: Repository<Definition>,
    @InjectRepository(ShippingCompany)
    private readonly shippingCompanies: Repository<ShippingCompany>,
    @InjectRepository(CustomerCreditParameter)
    private readonly customerCreditParameters: Repository<CustomerCreditParameter>,
  ) {}

  private text(value: unknown): string | null {
    const normalized = String(value ?? '')
      .replace(/\s+/g, ' ')
      .trim();
    return normalized || null;
  }

  private optionalText(
    value: unknown,
    fieldLabel: string,
    maxLength: number,
  ): string | null {
    const normalized = this.text(value);

    if (normalized && normalized.length > maxLength) {
      throw new BadRequestException(
        `${fieldLabel} نباید بیشتر از ${maxLength} کاراکتر باشد`,
      );
    }

    return normalized;
  }

  private shippingPhone(value: unknown): string | null {
    const raw = String(value ?? '').trim();

    if (!raw) return null;

    const latinDigits = raw
      .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
      .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));

    let normalized = latinDigits.replace(/[^\d+]/g, '');

    if (normalized.startsWith('+98')) {
      normalized = `0${normalized.slice(3)}`;
    } else if (normalized.startsWith('0098')) {
      normalized = `0${normalized.slice(4)}`;
    } else {
      normalized = normalized.replace(/\D/g, '');
    }

    if (!/^0\d{10}$/.test(normalized)) {
      throw new BadRequestException(
        'شماره تماس شرکت باربری باید ۱۱ رقم باشد و با ۰ شروع شود',
      );
    }

    return normalized;
  }

  private requiredText(
    value: unknown,
    fieldLabel: string,
    maxLength: number,
  ): string {
    const normalized = this.text(value);

    if (!normalized) {
      throw new BadRequestException(`${fieldLabel} الزامی است`);
    }

    if (normalized.length > maxLength) {
      throw new BadRequestException(
        `${fieldLabel} نباید بیشتر از ${maxLength} کاراکتر باشد`,
      );
    }

    return normalized;
  }

  private definitionType(value: unknown): DefinitionType {
    const type = String(value || '').trim() as DefinitionType;

    if (!DEFINITION_TYPES.includes(type)) {
      throw new BadRequestException('نوع تعریف نامعتبر است');
    }

    return type;
  }

  private sortOrder(value: unknown, fallback = 0): number {
    if (value === undefined || value === null || value === '') {
      return fallback;
    }

    const parsed = Number(value);

    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 1_000_000) {
      throw new BadRequestException('ترتیب نمایش نامعتبر است');
    }

    return parsed;
  }

  private color(value: unknown): string | null {
    const color = this.text(value);

    if (!color) return null;

    if (!/^#[0-9a-fA-F]{6}$/.test(color)) {
      throw new BadRequestException('رنگ انتخاب‌شده معتبر نیست');
    }

    return color.toUpperCase();
  }

  private icon(value: unknown): string | null {
    const icon = this.text(value);

    if (!icon) return null;

    /*
     * آیکن‌ها از Lucide در پنل ادمین انتخاب می‌شوند و در دیتابیس فقط
     * identifier امن آن‌ها (مثل shopping-cart) ذخیره می‌شود.
     *
     * بکند عمداً به پکیج lucide-react وابسته نیست؛ بنابراین به‌جای whitelist
     * محدود، فرمت identifier را اعتبارسنجی می‌کنیم. طول نیز با ستون
     * definitions.icon (varchar(40)) هماهنگ نگه داشته شده است.
     */
    if (icon.length > 40 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(icon)) {
      throw new BadRequestException('آیکن انتخاب‌شده معتبر نیست');
    }

    return icon;
  }

  private creditValue(value: unknown, label: string): number {
    if (value === undefined || value === null || value === '') {
      throw new BadRequestException(`${label} الزامی است`);
    }

    const parsed = Number(value);

    if (!Number.isFinite(parsed) || parsed < 0) {
      throw new BadRequestException(`${label} باید عددی و صفر یا بیشتر باشد`);
    }

    if (parsed > 999_999_999_999_999.999) {
      throw new BadRequestException(`${label} بیشتر از حد مجاز است`);
    }

    return Math.round(parsed * 1000) / 1000;
  }

  private validateCreditGradeOrder(values: {
    gradeA: number;
    gradeB: number;
    gradeC: number;
    gradeD: number;
    gradeE: number;
  }) {
    const { gradeA, gradeB, gradeC, gradeD, gradeE } = values;

    if (!(
      gradeA >= gradeB &&
      gradeB >= gradeC &&
      gradeC >= gradeD &&
      gradeD >= gradeE
    )) {
      throw new BadRequestException(
        'مقادیر رتبه‌بندی باید به ترتیب A ≥ B ≥ C ≥ D ≥ E باشند',
      );
    }
  }

  private duplicateError(error: any): never {
    if (error?.code === '23505' || error?.driverError?.code === '23505') {
      throw new BadRequestException('این مقدار قبلاً ثبت شده است');
    }

    throw error;
  }

  async listDefinitions(type?: string, includeInactive = true) {
    const where: any = {};

    if (type) {
      where.type = this.definitionType(type);
    }

    if (!includeInactive) {
      where.isActive = true;
    }

    return this.definitions.find({
      where,
      order: {
        type: 'ASC',
        sortOrder: 'ASC',
        name: 'ASC',
      },
    });
  }

  async createDefinition(body: any) {
    const type = this.definitionType(body?.type);
    const name = this.requiredText(body?.name, 'عنوان', 100);

    const duplicate = await this.definitions.findOne({
      where: {
        type,
        name: ILike(name),
      },
    });

    if (duplicate) {
      throw new BadRequestException('این مقدار قبلاً ثبت شده است');
    }

    const row = this.definitions.create({
      type,
      name,
      isActive: body?.isActive !== false,
      sortOrder: this.sortOrder(body?.sortOrder),
      color: this.color(body?.color),
      icon: this.icon(body?.icon),
    });

    try {
      return await this.definitions.save(row);
    } catch (error) {
      this.duplicateError(error);
    }
  }

  async updateDefinition(id: string, body: any) {
    const row = await this.definitions.findOne({
      where: { id },
    });

    if (!row) {
      throw new NotFoundException('تعریف موردنظر یافت نشد');
    }

    const type =
      body?.type === undefined ? row.type : this.definitionType(body.type);
    const name =
      body?.name === undefined
        ? row.name
        : this.requiredText(body.name, 'عنوان', 100);

    if (type !== row.type || name !== row.name) {
      const duplicate = await this.definitions.findOne({
        where: {
          type,
          name: ILike(name),
        },
      });

      if (duplicate && duplicate.id !== row.id) {
        throw new BadRequestException('این مقدار قبلاً ثبت شده است');
      }
    }

    row.type = type;
    row.name = name;

    if (body?.isActive !== undefined) {
      row.isActive = Boolean(body.isActive);
    }

    if (body?.sortOrder !== undefined) {
      row.sortOrder = this.sortOrder(body.sortOrder, row.sortOrder);
    }
    if (body?.color !== undefined) row.color = this.color(body.color);
    if (body?.icon !== undefined) row.icon = this.icon(body.icon);

    try {
      return await this.definitions.save(row);
    } catch (error) {
      this.duplicateError(error);
    }
  }

  async deleteDefinition(id: string) {
    const row = await this.definitions.findOne({
      where: { id },
    });

    if (!row) {
      throw new NotFoundException('تعریف موردنظر یافت نشد');
    }

    await this.definitions.remove(row);

    return { success: true };
  }

  async listCustomerCreditParameters(includeInactive = true) {
    const where = includeInactive ? {} : { isActive: true };

    return this.customerCreditParameters.find({
      where,
      order: {
        name: 'ASC',
      },
    });
  }

  async createCustomerCreditParameter(body: any) {
    const name = this.requiredText(body?.name, 'نام پارامتر', 100);
    const unit = this.text(body?.unit);

    if (unit && unit.length > 40) {
      throw new BadRequestException(
        'واحد اندازه‌گیری نباید بیشتر از ۴۰ کاراکتر باشد',
      );
    }

    const duplicate = await this.customerCreditParameters.findOne({
      where: { name: ILike(name) },
    });

    if (duplicate) {
      throw new BadRequestException('این پارامتر قبلاً ثبت شده است');
    }

    const gradeValues = {
      gradeA: this.creditValue(body?.gradeA, 'مقدار A'),
      gradeB: this.creditValue(body?.gradeB, 'مقدار B'),
      gradeC: this.creditValue(body?.gradeC, 'مقدار C'),
      gradeD: this.creditValue(body?.gradeD, 'مقدار D'),
      gradeE: this.creditValue(body?.gradeE, 'مقدار E'),
    };

    this.validateCreditGradeOrder(gradeValues);

    const row = this.customerCreditParameters.create({
      name,
      unit,
      ...gradeValues,
      isActive: body?.isActive !== false,
    });

    try {
      return await this.customerCreditParameters.save(row);
    } catch (error) {
      this.duplicateError(error);
    }
  }

  async updateCustomerCreditParameter(id: string, body: any) {
    const row = await this.customerCreditParameters.findOne({
      where: { id },
    });

    if (!row) {
      throw new NotFoundException('پارامتر تعیین اعتبار یافت نشد');
    }

    if (body?.name !== undefined) {
      const name = this.requiredText(body.name, 'نام پارامتر', 100);

      if (name !== row.name) {
        const duplicate = await this.customerCreditParameters.findOne({
          where: { name: ILike(name) },
        });

        if (duplicate && duplicate.id !== row.id) {
          throw new BadRequestException('این پارامتر قبلاً ثبت شده است');
        }
      }

      row.name = name;
    }

    if (body?.unit !== undefined) {
      const unit = this.text(body.unit);

      if (unit && unit.length > 40) {
        throw new BadRequestException(
          'واحد اندازه‌گیری نباید بیشتر از ۴۰ کاراکتر باشد',
        );
      }

      row.unit = unit;
    }

    if (body?.gradeA !== undefined) {
      row.gradeA = this.creditValue(body.gradeA, 'مقدار A');
    }
    if (body?.gradeB !== undefined) {
      row.gradeB = this.creditValue(body.gradeB, 'مقدار B');
    }
    if (body?.gradeC !== undefined) {
      row.gradeC = this.creditValue(body.gradeC, 'مقدار C');
    }
    if (body?.gradeD !== undefined) {
      row.gradeD = this.creditValue(body.gradeD, 'مقدار D');
    }
    if (body?.gradeE !== undefined) {
      row.gradeE = this.creditValue(body.gradeE, 'مقدار E');
    }

    this.validateCreditGradeOrder({
      gradeA: Number(row.gradeA),
      gradeB: Number(row.gradeB),
      gradeC: Number(row.gradeC),
      gradeD: Number(row.gradeD),
      gradeE: Number(row.gradeE),
    });

    if (body?.isActive !== undefined) {
      row.isActive = Boolean(body.isActive);
    }

    try {
      return await this.customerCreditParameters.save(row);
    } catch (error) {
      this.duplicateError(error);
    }
  }

  async deleteCustomerCreditParameter(id: string) {
    const row = await this.customerCreditParameters.findOne({
      where: { id },
    });

    if (!row) {
      throw new NotFoundException('پارامتر تعیین اعتبار یافت نشد');
    }

    const usage = await this.customerCreditParameters.manager.query(
      `
        SELECT 1
        FROM "customer_credit_parameter_values"
        WHERE "parameterId" = $1
        LIMIT 1
      `,
      [id],
    );

    if (Array.isArray(usage) && usage.length > 0) {
      throw new BadRequestException(
        'این پارامتر برای مشتری ثبت شده است؛ به‌جای حذف آن را غیرفعال کنید',
      );
    }

    await this.customerCreditParameters.remove(row);

    return { success: true };
  }

  async listShippingCompanies(includeInactive = true) {
    const where = includeInactive ? {} : { isActive: true };

    return this.shippingCompanies.find({
      where,
      order: {
        sortOrder: 'ASC',
        name: 'ASC',
      },
    });
  }

  async createShippingCompany(body: any) {
    const name = this.requiredText(body?.name, 'نام شرکت باربری', 150);

    const duplicate = await this.shippingCompanies.findOne({
      where: { name: ILike(name) },
    });

    if (duplicate) {
      throw new BadRequestException('این شرکت باربری قبلاً ثبت شده است');
    }

    const row = this.shippingCompanies.create({
      name,
      address: this.optionalText(body?.address, 'آدرس', 500),
      phone: this.shippingPhone(body?.phone),
      responsiblePerson: this.optionalText(
        body?.responsiblePerson,
        'شخص مسئول',
        120,
      ),
      isActive: body?.isActive !== false,
      sortOrder: this.sortOrder(body?.sortOrder),
    });

    try {
      return await this.shippingCompanies.save(row);
    } catch (error) {
      this.duplicateError(error);
    }
  }

  async updateShippingCompany(id: string, body: any) {
    const row = await this.shippingCompanies.findOne({
      where: { id },
    });

    if (!row) {
      throw new NotFoundException('شرکت باربری موردنظر یافت نشد');
    }

    const name =
      body?.name === undefined
        ? row.name
        : this.requiredText(body.name, 'نام شرکت باربری', 150);

    if (name !== row.name) {
      const duplicate = await this.shippingCompanies.findOne({
        where: { name: ILike(name) },
      });

      if (duplicate && duplicate.id !== row.id) {
        throw new BadRequestException('این شرکت باربری قبلاً ثبت شده است');
      }
    }

    row.name = name;

    if (body?.address !== undefined) {
      row.address = this.optionalText(body.address, 'آدرس', 500);
    }

    if (body?.phone !== undefined) {
      row.phone = this.shippingPhone(body.phone);
    }

    if (body?.responsiblePerson !== undefined) {
      row.responsiblePerson = this.optionalText(
        body.responsiblePerson,
        'شخص مسئول',
        120,
      );
    }

    if (body?.isActive !== undefined) {
      row.isActive = Boolean(body.isActive);
    }

    if (body?.sortOrder !== undefined) {
      row.sortOrder = this.sortOrder(body.sortOrder, row.sortOrder);
    }

    try {
      return await this.shippingCompanies.save(row);
    } catch (error) {
      this.duplicateError(error);
    }
  }

  async deleteShippingCompany(id: string) {
    const row = await this.shippingCompanies.findOne({
      where: { id },
    });

    if (!row) {
      throw new NotFoundException('شرکت باربری موردنظر یافت نشد');
    }

    await this.shippingCompanies.remove(row);

    return { success: true };
  }
}
