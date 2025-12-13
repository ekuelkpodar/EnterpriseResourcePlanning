import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const tenantHeader = request.headers['x-tenant-id'] as string | undefined;
    const user = request.user;
    if (!user) return true;
    if (tenantHeader && tenantHeader !== user.tenantId) {
      throw new ForbiddenException('Tenant mismatch');
    }
    request.tenantId = tenantHeader || user.tenantId;
    return true;
  }
}
