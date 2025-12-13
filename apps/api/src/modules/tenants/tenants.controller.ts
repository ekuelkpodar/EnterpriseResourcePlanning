import { Controller, Get } from '@nestjs/common';
import { TenantsService } from './tenants.service';
import { Public } from '../common/public.decorator';

@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenants: TenantsService) {}

  @Get()
  @Public()
  list() {
    return this.tenants.list();
  }
}
