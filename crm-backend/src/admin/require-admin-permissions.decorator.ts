import { SetMetadata } from '@nestjs/common';
import type { AdminPermissionKey } from './admin-permissions.constants';

export const ADMIN_REQUIRED_PERMISSIONS = 'admin_required_permissions';

export const RequireAdminPermissions = (...permissions: AdminPermissionKey[]) =>
  SetMetadata(ADMIN_REQUIRED_PERMISSIONS, permissions);
