import { z } from 'zod';
export const FileFindUniqueResultSchema = z.nullable(z.object({
  id: z.string(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: z.unknown(),
  size: z.number().int().optional(),
  createdAt: z.date(),
  equipment: z.unknown().optional(),
  equipmentId: z.string().optional(),
  maintenance: z.unknown().optional(),
  maintenanceId: z.string().optional()
}));