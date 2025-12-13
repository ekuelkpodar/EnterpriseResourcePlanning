import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import { PartiesService } from './parties.service';
import { RequirePermissions } from '../rbac/permissions.decorator';
import { IsIn, IsOptional, IsString } from 'class-validator';

class CreatePartyDto {
  @IsString()
  name: string;

  @IsString()
  code: string;

  @IsString()
  @IsIn(['CUSTOMER', 'VENDOR', 'EMPLOYEE'])
  type: 'CUSTOMER' | 'VENDOR' | 'EMPLOYEE';

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}

@Controller('parties')
export class PartiesController {
  constructor(private readonly parties: PartiesService) {}

  @Get()
  @RequirePermissions('sales.read')
  list(@Req() req: any, @Query('type') type?: 'CUSTOMER' | 'VENDOR' | 'EMPLOYEE') {
    return this.parties.list(req.user.tenantId, type);
  }

  @Post()
  @RequirePermissions('sales.write')
  create(@Req() req: any, @Body() dto: CreatePartyDto) {
    return this.parties.create({ ...dto, tenantId: req.user.tenantId });
  }
}
