import { z } from 'zod';
export const MaintenanceAnswerBooleanFindManyResultSchema = z.object({
  data: z.array(z.object({
  id: z.string(),
  value: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
  protocol: z.unknown(),
  protocolId: z.string(),
  question: z.unknown(),
  questionId: z.string()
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