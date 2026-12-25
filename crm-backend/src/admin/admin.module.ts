import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller';
import { AdminKeyGuard } from './admin-key.guard';
import { UsersModule } from '../users/users.module';
import { CustomersModule } from '../customers/customers.module';
import { WalletModule } from '../wallet/wallet.module';
import { PlansModule } from '../plans/plans.module';
import {
  CatalogBrand,
  CatalogFactory,
  CatalogInventory,
  CatalogProduct,
  CatalogProductCategory,
  CatalogSpec,
  CatalogWarehouse,
  CommissionRule,
  SalesQuote,
} from './catalog.entities';
import { CatalogController } from './catalog.controller';
import { CatalogService } from './catalog.service';
import { AdminUser } from '../auth/entities/admin-user.entity';
import { AdminJwtGuard } from '../auth/guards/admin-jwt.guard';
import { AdminPermission } from './entities/admin-permission.entity';
import { AdminPermissionsController } from './admin-permissions.controller';
import { AdminPermissionsService } from './admin-permissions.service';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';
import { User } from '../users/entities/user.entity';
import { Customer } from '../customers/entities/customer.entity';
import { NotificationsModule } from '../notifications/notifications.module';
import { AdminBroadcastController } from './admin-broadcast.controller';
import { AdminBroadcastService } from './admin-broadcast.service';
import { AdminPermissionGuard } from './admin-permission.guard';
import { AdminCustomerCreditController } from './admin-customer-credit.controller';
import { AdminCustomerCreditService } from './admin-customer-credit.service';
import { SalesTarget } from './entities/sales-target.entity';
import { SalesTargetsController } from './sales-targets.controller';
import { SalesTargetsService } from './sales-targets.service';
import { SalesShipment } from './entities/sales-shipment.entity';
import { SalesShipmentsController } from './sales-shipments.controller';
import { SalesShipmentsService } from './sales-shipments.service';
import { ShippingCompany } from '../definitions/entities/shipping-company.entity';
import { SmsModule } from '../sms/sms.module';
import { CustomerQuotePortalController } from './customer-quote-portal.controller';

@Module({
  imports: [
    UsersModule,
    CustomersModule,
    WalletModule,
    PlansModule,
    NotificationsModule,
    SmsModule,
    JwtModule.register({}),
    TypeOrmModule.forFeature([
      CatalogFactory,
      CatalogBrand,
      CatalogSpec,
      CatalogProductCategory,
      CatalogWarehouse,
      CatalogProduct,
      CatalogInventory,
      CommissionRule,
      SalesQuote,
      SalesTarget,
      SalesShipment,
      ShippingCompany,
      AdminUser,
      AdminPermission,
      User,
      Customer,
    ]),
  ],
  controllers: [
    AdminController,
    CatalogController,
    AdminPermissionsController,
    EmployeesController,
    AdminBroadcastController,
    AdminCustomerCreditController,
    SalesTargetsController,
    SalesShipmentsController,
    CustomerQuotePortalController,
  ],
  providers: [
    AdminKeyGuard,
    AdminJwtGuard,
    AdminPermissionGuard,
    CatalogService,
    AdminPermissionsService,
    EmployeesService,
    AdminBroadcastService,
    AdminCustomerCreditService,
    SalesTargetsService,
    SalesShipmentsService,
  ],
  exports: [AdminKeyGuard],
})
export class AdminModule {}
