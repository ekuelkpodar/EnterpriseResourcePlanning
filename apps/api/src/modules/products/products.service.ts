import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  list(tenantId: string) {
    return this.prisma.product.findMany({
      where: { tenantId },
      include: { uom: true, taxRate: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(data: {
    tenantId: string;
    name: string;
    sku: string;
    uomId: string;
    isService?: boolean;
    description?: string;
    taxRateId?: string;
  }) {
    return this.prisma.product.create({ data });
  }

  listUoms(tenantId: string) {
    return this.prisma.uom.findMany({ where: { tenantId } });
  }

  listPriceLists(tenantId: string) {
    return this.prisma.priceList.findMany({
      where: { tenantId },
      include: { items: true },
    });
  }
}
