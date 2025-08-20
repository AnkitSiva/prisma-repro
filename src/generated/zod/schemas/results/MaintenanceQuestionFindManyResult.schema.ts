import { z } from 'zod';
export const MaintenanceQuestionFindManyResultSchema = z.object({
  data: z.array(z.object({
  id: z.string(),
  text: z.string(),
  type: z.unknown(),
  required: z.boolean(),
  order: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
  maintenanceType: z.unknown(),
  maintenanceTypeId: z.string(),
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