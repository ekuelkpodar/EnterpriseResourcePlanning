export type Permission =
  | 'admin.manage'
  | 'sales.read'
  | 'sales.write'
  | 'sales.approve'
  | 'sales.post'
  | 'purchasing.read'
  | 'purchasing.write'
  | 'purchasing.approve'
  | 'inventory.read'
  | 'inventory.write'
  | 'accounting.post'
  | 'reporting.read';

export type Role =
  | 'admin'
  | 'accountant'
  | 'sales_rep'
  | 'procurement'
  | 'warehouse_manager'
  | 'analyst';

export interface CurrentUser {
  userId: string;
  tenantId: string;
  roles: Role[];
  permissions: Permission[];
}
