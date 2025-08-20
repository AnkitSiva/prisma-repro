import { z } from 'zod';

export const MaintenanceTypeScalarFieldEnumSchema = z.enum(['id', 'name', 'description', 'intervalType', 'intervalValue', 'createdAt', 'updatedAt', 'equipmentId'])