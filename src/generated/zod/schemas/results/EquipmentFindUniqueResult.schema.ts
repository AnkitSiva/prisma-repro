import { z } from 'zod';
export const EquipmentFindUniqueResultSchema = z.nullable(z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  mainPhotoUrl: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  customer: z.unknown(),
  customerId: z.string(),
  files: z.array(z.unknown()),
  maintenances: z.array(z.unknown()),
  maintenanceTypes: z.array(z.unknown())
}));