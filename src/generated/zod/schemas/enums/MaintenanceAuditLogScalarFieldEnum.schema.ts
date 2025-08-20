import { z } from 'zod';

export const MaintenanceAuditLogScalarFieldEnumSchema = z.enum(['id', 'action', 'oldValue', 'newValue', 'description', 'createdAt', 'maintenanceId', 'userId'])