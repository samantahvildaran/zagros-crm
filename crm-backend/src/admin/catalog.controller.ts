import {
  Body,
  Controller,
  Delete,
  BadRequestException,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { mkdirSync } from 'fs';
import { AdminKeyGuard } from './admin-key.guard';
import { CatalogService } from './catalog.service';

const catalogLogosDirectory = join(
  __dirname,
  '..',
  '..',
  'uploads',
  'catalog-logos',
);
mkdirSync(catalogLogosDirectory, { recursive: true });

const catalogLogoStorage = diskStorage({
  destination: catalogLogosDirectory,
  filename: (_req, file, callback) => {
    const extension = extname(file.originalname).toLowerCase();
    callback(
      null,
      `logo-${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`,
    );
  },
});

const catalogLogoFilter = (
  _req: unknown,
  file: Express.Multer.File,
  callback: any,
) => {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
    return callback(
      new BadRequestException('فقط تصاویر JPG، PNG و WebP مجاز هستند'),
      false,
    );
  }
  callback(null, true);
};

const catalogLogoUpload = FileInterceptor('logo', {
  storage: catalogLogoStorage,
  fileFilter: catalogLogoFilter,
  limits: { fileSize: 1024 * 1024 },
});

const catalogProductsDirectory = join(
  __dirname,
  '..',
  '..',
  'uploads',
  'catalog-products',
);
mkdirSync(catalogProductsDirectory, { recursive: true });

const catalogProductImageStorage = diskStorage({
  destination: catalogProductsDirectory,
  filename: (_req, file, callback) => {
    const extension = extname(file.originalname).toLowerCase();
    callback(
      null,
      `product-${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`,
    );
  },
});

const catalogProductImageUpload = FileInterceptor('image', {
  storage: catalogProductImageStorage,
  fileFilter: catalogLogoFilter,
  limits: { fileSize: 3 * 1024 * 1024 },
});

@Controller('admin/catalog')
@UseGuards(AdminKeyGuard)
export class CatalogController {
  constructor(private service: CatalogService) {}

  @Get('product-categories')
  productCategories() {
    return this.service.listProductCategories();
  }

  @Post('product-categories')
  addProductCategory(@Body() body: any) {
    return this.service.createProductCategory(body);
  }

  @Patch('product-categories/:id')
  updateProductCategory(@Param('id') id: string, @Body() body: any) {
    return this.service.updateProductCategory(Number(id), body);
  }

  @Delete('product-categories/:id')
  deleteProductCategory(@Param('id') id: string) {
    return this.service.deleteProductCategory(Number(id));
  }

  @Get('warehouses')
  warehouses() {
    return this.service.listWarehouses();
  }

  @Post('warehouses')
  addWarehouse(@Body() body: any) {
    return this.service.createWarehouse(body);
  }

  @Patch('warehouses/:id')
  updateWarehouse(@Param('id') id: string, @Body() body: any) {
    return this.service.updateWarehouse(Number(id), body);
  }

  @Delete('warehouses/:id')
  deleteWarehouse(@Param('id') id: string) {
    return this.service.deleteWarehouse(Number(id));
  }

  @Get('inventory')
  inventory(
    @Query('q') q?: string,
    @Query('warehouseId') warehouseId?: string,
    @Query('productId') productId?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.service.listInventory({
      q,
      warehouseId: warehouseId ? Number(warehouseId) : undefined,
      productId: productId ? Number(productId) : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Post('inventory')
  addInventory(@Body() body: any) {
    return this.service.createInventory(body);
  }

  @Patch('inventory/:id')
  updateInventory(@Param('id') id: string, @Body() body: any) {
    return this.service.updateInventory(Number(id), body);
  }

  @Delete('inventory/:id')
  deleteInventory(@Param('id') id: string) {
    return this.service.deleteInventory(Number(id));
  }

  @Get('commission-rules')
  commissionRules(
    @Query('q') q?: string,
    @Query('manufacturerId') manufacturerId?: string,
    @Query('productCategoryId') productCategoryId?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.service.listCommissionRules({
      q,
      manufacturerId: manufacturerId ? Number(manufacturerId) : undefined,
      productCategoryId: productCategoryId
        ? Number(productCategoryId)
        : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Post('commission-rules')
  addCommissionRule(@Body() body: any) {
    return this.service.createCommissionRule(body);
  }

  @Patch('commission-rules/:id')
  updateCommissionRule(@Param('id') id: string, @Body() body: any) {
    return this.service.updateCommissionRule(Number(id), body);
  }

  @Delete('commission-rules/:id')
  deleteCommissionRule(@Param('id') id: string) {
    return this.service.deleteCommissionRule(Number(id));
  }

  @Get('factories')
  factories() {
    return this.service.listFactories();
  }

  @Post('factories')
  @UseInterceptors(catalogLogoUpload)
  addFactory(@Body() body: any, @UploadedFile() file?: Express.Multer.File) {
    return this.service.createFactory(body, file);
  }

  @Patch('factories/:id')
  @UseInterceptors(catalogLogoUpload)
  updateFactory(
    @Param('id') id: string,
    @Body() body: any,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.service.updateFactory(Number(id), body, file);
  }

  @Delete('factories/:id')
  deleteFactory(@Param('id') id: string) {
    return this.service.deleteFactory(Number(id));
  }

  @Get('brands')
  brands() {
    return this.service.listBrands();
  }

  @Post('brands')
  @UseInterceptors(catalogLogoUpload)
  addBrand(@Body() body: any, @UploadedFile() file?: Express.Multer.File) {
    return this.service.createBrand(body, file);
  }

  @Patch('brands/:id')
  @UseInterceptors(catalogLogoUpload)
  updateBrand(
    @Param('id') id: string,
    @Body() body: any,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.service.updateBrand(Number(id), body, file);
  }

  @Delete('brands/:id')
  deleteBrand(@Param('id') id: string) {
    return this.service.deleteBrand(Number(id));
  }

  @Get('specifications')
  specs() {
    return this.service.listSpecs();
  }

  @Post('specifications')
  addSpec(@Body() body: any) {
    return this.service.createSpec(body);
  }

  @Patch('specifications/:id')
  updateSpec(@Param('id') id: string, @Body() body: any) {
    return this.service.updateSpec(Number(id), body);
  }

  @Delete('specifications/:id')
  deleteSpec(@Param('id') id: string) {
    return this.service.deleteSpec(Number(id));
  }

  @Get('products')
  products(
    @Query('factoryId') factoryId?: string,
    @Query('categoryId') categoryId?: string,
    @Query('available') available?: string,
    @Query('q') q?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.service.listProducts({
      factoryId: factoryId ? Number(factoryId) : undefined,
      categoryId: categoryId ? Number(categoryId) : undefined,
      available:
        available === undefined
          ? undefined
          : ['true', '1'].includes(available.toLowerCase()),
      q,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get('products/:id')
  product(@Param('id') id: string) {
    return this.service.getProduct(Number(id));
  }

  @Post('products')
  @UseInterceptors(catalogProductImageUpload)
  addProduct(@Body() body: any, @UploadedFile() file?: Express.Multer.File) {
    return this.service.createProduct(body, file);
  }

  @Patch('products/:id')
  @UseInterceptors(catalogProductImageUpload)
  updateProduct(
    @Param('id') id: string,
    @Body() body: any,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.service.updateProduct(Number(id), body, file);
  }

  @Delete('products/:id')
  deleteProduct(@Param('id') id: string) {
    return this.service.deleteProduct(Number(id));
  }

  @Get('reservation-stock')
  reservationStock(@Query('productId') productId?: string) {
    return this.service.listReservationStock(
      productId ? Number(productId) : undefined,
    );
  }

  @Get('admin-reservations')
  adminReservations(
    @Query('q') q?: string,
    @Query('status') status?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.service.listAdminReservations({
      q,
      status,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get('admin-reservations/:id')
  adminReservation(@Param('id') id: string) {
    return this.service.getAdminReservation(Number(id));
  }

  @Patch('admin-reservations/:id/approve')
  approveReservation(@Param('id') id: string) {
    return this.service.approveReservation(Number(id));
  }

  @Patch('admin-reservations/:id/reject')
  rejectReservation(@Param('id') id: string, @Body() body: any) {
    return this.service.rejectReservation(
      Number(id),
      body?.note ? String(body.note) : '',
    );
  }

  @Get('reservations')
  reservations(
    @Query('ownerId') ownerId: string,
    @Query('q') q?: string,
    @Query('status') status?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.service.listReservations(ownerId, {
      q,
      status,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get('reservations/:id')
  reservation(@Param('id') id: string, @Query('ownerId') ownerId: string) {
    return this.service.getReservation(Number(id), ownerId);
  }

  @Post('reservations')
  addReservation(@Body() body: any) {
    return this.service.createReservation(body);
  }

  @Patch('reservations/:id')
  updateReservation(@Param('id') id: string, @Body() body: any) {
    return this.service.updateReservation(
      Number(id),
      String(body.ownerId || ''),
      body,
    );
  }

  @Delete('reservations/:id')
  deleteReservation(
    @Param('id') id: string,
    @Query('ownerId') ownerId: string,
  ) {
    return this.service.deleteReservation(Number(id), ownerId);
  }

  @Post('reservations/:id/convert')
  convertReservation(@Param('id') id: string, @Body() body: any) {
    return this.service.convertReservationToQuote(
      Number(id),
      String(body.ownerId || ''),
    );
  }

  @Get('admin-quotes')
  adminQuotes(
    @Query('q') q?: string,
    @Query('status') status?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const normalizedStatus =
      status === 'draft' ||
      status === 'submitted' ||
      status === 'financial_approved' ||
      status === 'manager_approved' ||
      status === 'awaiting_customer' ||
      status === 'customer_approved'
        ? status
        : undefined;

    return this.service.listAdminQuotes({
      q,
      status: normalizedStatus,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get('admin-quotes/:id')
  adminQuote(@Param('id') id: string) {
    return this.service.getAdminQuote(Number(id));
  }

  @Patch('admin-quotes/:id/approve-financial')
  approveAdminQuoteFinancial(@Param('id') id: string) {
    return this.service.approveQuoteFinancial(Number(id));
  }

  @Get('quotes')
  quotes(
    @Query('ownerId') ownerId: string,
    @Query('q') q?: string,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string,
    @Query('province') province?: string,
    @Query('customerGroup') customerGroup?: string,
  ) {
    return this.service.listQuotes(ownerId, {
      q,
      dateFrom,
      dateTo,
      province,
      customerGroup,
    });
  }

  @Get('quotes/filter-options')
  quoteFilterOptions(@Query('ownerId') ownerId: string) {
    return this.service.getQuoteFilterOptions(ownerId);
  }

  @Get('quotes/:id')
  quote(@Param('id') id: string, @Query('ownerId') ownerId: string) {
    return this.service.getQuote(Number(id), ownerId);
  }

  @Post('quotes')
  addQuote(@Body() body: any) {
    return this.service.createQuote(body);
  }

  @Patch('quotes/:id')
  updateQuote(@Param('id') id: string, @Body() body: any) {
    return this.service.updateQuote(
      Number(id),
      String(body.ownerId || ''),
      body,
    );
  }

  @Delete('quotes/:id')
  deleteQuote(@Param('id') id: string, @Query('ownerId') ownerId: string) {
    return this.service.deleteQuote(Number(id), ownerId);
  }
}
