import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AdminKeyGuard } from '../admin/admin-key.guard';
import { DefinitionsService } from './definitions.service';

@Controller('admin/definitions')
@UseGuards(AdminKeyGuard)
export class DefinitionsController {
  constructor(private readonly definitionsService: DefinitionsService) {}

  @Get('items')
  listDefinitions(
    @Query('type') type?: string,
    @Query('includeInactive') includeInactive?: string,
  ) {
    return this.definitionsService.listDefinitions(
      type,
      includeInactive !== 'false',
    );
  }

  @Post('items')
  createDefinition(@Body() body: any) {
    return this.definitionsService.createDefinition(body);
  }

  @Patch('items/:id')
  updateDefinition(@Param('id') id: string, @Body() body: any) {
    return this.definitionsService.updateDefinition(id, body);
  }

  @Delete('items/:id')
  deleteDefinition(@Param('id') id: string) {
    return this.definitionsService.deleteDefinition(id);
  }

  @Get('credit-parameters')
  listCustomerCreditParameters(
    @Query('includeInactive') includeInactive?: string,
  ) {
    return this.definitionsService.listCustomerCreditParameters(
      includeInactive !== 'false',
    );
  }

  @Post('credit-parameters')
  createCustomerCreditParameter(@Body() body: any) {
    return this.definitionsService.createCustomerCreditParameter(body);
  }

  @Patch('credit-parameters/:id')
  updateCustomerCreditParameter(@Param('id') id: string, @Body() body: any) {
    return this.definitionsService.updateCustomerCreditParameter(id, body);
  }

  @Delete('credit-parameters/:id')
  deleteCustomerCreditParameter(@Param('id') id: string) {
    return this.definitionsService.deleteCustomerCreditParameter(id);
  }

  @Get('shipping-companies')
  listShippingCompanies(@Query('includeInactive') includeInactive?: string) {
    return this.definitionsService.listShippingCompanies(
      includeInactive !== 'false',
    );
  }

  @Post('shipping-companies')
  createShippingCompany(@Body() body: any) {
    return this.definitionsService.createShippingCompany(body);
  }

  @Patch('shipping-companies/:id')
  updateShippingCompany(@Param('id') id: string, @Body() body: any) {
    return this.definitionsService.updateShippingCompany(id, body);
  }

  @Delete('shipping-companies/:id')
  deleteShippingCompany(@Param('id') id: string) {
    return this.definitionsService.deleteShippingCompany(id);
  }
}
