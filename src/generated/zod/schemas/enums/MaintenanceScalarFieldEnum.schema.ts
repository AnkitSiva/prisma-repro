import { z } from 'zod';

export const MaintenanceScalarFieldEnumSchema = z.enum(['id', 'scheduledAt', 'completedAt', 'status', 'notes', 'createdAt', 'updatedAt', 'equipmentId', 'maintenanceTypeId', 'assignedToId'])