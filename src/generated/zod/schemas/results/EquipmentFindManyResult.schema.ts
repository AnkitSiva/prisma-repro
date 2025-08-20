import { z } from 'zod';
export const EquipmentFindManyResultSchema = z.object({
  data: z.array(z.object({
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