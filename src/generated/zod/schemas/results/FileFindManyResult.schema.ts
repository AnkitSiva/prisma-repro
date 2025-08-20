import { z } from 'zod';
export const FileFindManyResultSchema = z.object({
  data: z.array(z.object({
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
})),
  pagination: z.object({
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1),
  total: z.number().int().min(0),
  totalPages: z.number().int().min(0),
  hasNext: z.boolean(),
  hasPrev: z.boolean()
})
});