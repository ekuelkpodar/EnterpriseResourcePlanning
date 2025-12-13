import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { RequirePermissions } from '../rbac/permissions.decorator';
import { IsEmail, IsString, MinLength } from 'class-validator';

class CreateUserDto {
  @IsEmail()
  email: string;

  @MinLength(8)
  password: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;
}

@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  @RequirePermissions('admin.manage')
  list(@Req() req: any) {
    return this.users.list(req.user.tenantId);
  }

  @Get(':id')
  @RequirePermissions('admin.manage')
  find(@Param('id') id: string) {
    return this.users.findById(id);
  }

  @Post()
  @RequirePermissions('admin.manage')
  create(@Req() req: any, @Body() dto: CreateUserDto) {
    return this.users.create({ ...dto, tenantId: req.user.tenantId });
  }
}
