import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { ProductsService } from './products.service';
import { RequirePermissions } from '../rbac/permissions.decorator';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  sku: string;

  @IsString()
  uomId: string;

  @IsOptional()
  @IsBoolean()
  isService?: boolean;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  taxRateId?: string;
}

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  @RequirePermissions('sales.read')
  list(@Req() req: any) {
    return this.products.list(req.user.tenantId);
  }

  @Post()
  @RequirePermissions('sales.write')
  create(@Req() req: any, @Body() dto: CreateProductDto) {
    return this.products.create({ ...dto, tenantId: req.user.tenantId });
  }

  @Get('uoms/list')
  @RequirePermissions('sales.read')
  uoms(@Req() req: any) {
    return this.products.listUoms(req.user.tenantId);
  }

  @Get('pricelists')
  @RequirePermissions('sales.read')
  priceLists(@Req() req: any) {
    return this.products.listPriceLists(req.user.tenantId);
  }
}
