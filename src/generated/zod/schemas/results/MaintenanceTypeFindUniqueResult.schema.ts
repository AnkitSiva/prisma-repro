import { z } from 'zod';
export const MaintenanceTypeFindUniqueResultSchema = z.nullable(z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  intervalType: z.unknown(),
  intervalValue: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
  equipment: z.unknown(),
  equipmentId: z.string(),
  questions: z.array(z.unknown()),
  maintenances: z.array(z.unknown())
}));