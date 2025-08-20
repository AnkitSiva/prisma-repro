import { z } from 'zod';
export const MaintenanceProtocolFindManyResultSchema = z.object({
  data: z.array(z.object({
  id: z.string(),
  revision: z.number().int(),
  signatureUrl: z.string().optional(),
  signedAt: z.date().optional(),
  signedBy: z.string().optional(),
  completedAt: z.date().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  maintenance: z.unknown(),
  maintenanceId: z.string(),
  createdBy: z.unknown(),
  createdById: z.string(),
  booleanAnswers: z.array(z.unknown()),
  textAnswers: z.array(z.unknown()),
  dateAnswers: z.array(z.unknown())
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