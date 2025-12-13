import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { v4 as uuid } from 'uuid';

const prisma = new PrismaClient();

async function main() {
  const tenant = await prisma.tenant.upsert({
    where: { code: 'demo' },
    update: {},
    create: {
      code: 'demo',
      name: 'Demo Corp',
    },
  });

  const permissions = [
    'admin.manage',
    'sales.read',
    'sales.write',
    'sales.approve',
    'sales.post',
    'purchasing.read',
    'purchasing.write',
    'purchasing.approve',
    'inventory.read',
    'inventory.write',
    'accounting.post',
    'reporting.read',
  ];

  const permissionRows = await Promise.all(
    permissions.map((code) =>
      prisma.permission.upsert({
        where: { id: code },
        update: {},
        create: { id: code, code },
      }),
    ),
  );

  const adminRole = await prisma.role.upsert({
    where: { code_tenantId: { code: 'admin', tenantId: tenant.id } },
    update: {},
    create: {
      code: 'admin',
      name: 'Admin',
      tenantId: tenant.id,
    },
  });

  for (const perm of permissionRows) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: adminRole.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: adminRole.id,
        permissionId: perm.id,
      },
    });
  }

  const passwordHash = await bcrypt.hash('admin123', 10);
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@demo.com' },
    update: {},
    create: {
      email: 'admin@demo.com',
      passwordHash,
      firstName: 'Demo',
      lastName: 'Admin',
      tenantId: tenant.id,
    },
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: adminUser.id, roleId: adminRole.id } },
    update: {},
    create: {
      userId: adminUser.id,
      roleId: adminRole.id,
    },
  });

  const uomEach = await prisma.uom.upsert({
    where: { code_tenantId: { code: 'EA', tenantId: tenant.id } },
    update: {},
    create: { code: 'EA', name: 'Each', tenantId: tenant.id },
  });

  const tax = await prisma.taxRate.upsert({
    where: { id: 'tax-demo' },
    update: {},
    create: { id: 'tax-demo', name: 'Standard', rate: 0.07, tenantId: tenant.id },
  });

  const product = await prisma.product.upsert({
    where: { sku_tenantId: { sku: 'SKU-1', tenantId: tenant.id } },
    update: {},
    create: {
      tenantId: tenant.id,
      name: 'Demo Product',
      sku: 'SKU-1',
      uomId: uomEach.id,
      taxRateId: tax.id,
    },
  });

  const priceList = await prisma.priceList.upsert({
    where: { id: 'default-price-list' },
    update: {},
    create: { id: 'default-price-list', tenantId: tenant.id, name: 'Standard', isDefault: true, currency: 'USD' },
  });

  await prisma.priceListItem.upsert({
    where: { priceListId_productId: { priceListId: priceList.id, productId: product.id } },
    update: {},
    create: { priceListId: priceList.id, productId: product.id, price: 100 },
  });

  await prisma.party.upsert({
    where: { code_tenantId: { code: 'CUST-DEMO', tenantId: tenant.id } },
    update: {},
    create: { code: 'CUST-DEMO', name: 'Demo Customer', tenantId: tenant.id, type: 'CUSTOMER' },
  });

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
