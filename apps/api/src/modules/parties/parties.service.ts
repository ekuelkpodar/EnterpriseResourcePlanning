import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class PartiesService {
  constructor(private readonly prisma: PrismaService) {}

  list(tenantId: string, type?: 'CUSTOMER' | 'VENDOR' | 'EMPLOYEE') {
    return this.prisma.party.findMany({
      where: { tenantId, type },
      include: { addresses: true, contacts: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(data: {
    tenantId: string;
    name: string;
    code: string;
    type: 'CUSTOMER' | 'VENDOR' | 'EMPLOYEE';
    email?: string;
    phone?: string;
  }) {
    return this.prisma.party.create({
      data: {
        tenantId: data.tenantId,
        name: data.name,
        code: data.code,
        type: data.type,
        contacts: data.email || data.phone ? { create: { tenantId: data.tenantId, name: data.name, email: data.email, phone: data.phone } } : undefined,
      },
    });
  }
}
