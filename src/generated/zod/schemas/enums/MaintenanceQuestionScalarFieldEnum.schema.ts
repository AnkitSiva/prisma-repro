import { z } from 'zod';

export const MaintenanceQuestionScalarFieldEnumSchema = z.enum(['id', 'text', 'type', 'required', 'order', 'createdAt', 'updatedAt', 'maintenanceTypeId'])