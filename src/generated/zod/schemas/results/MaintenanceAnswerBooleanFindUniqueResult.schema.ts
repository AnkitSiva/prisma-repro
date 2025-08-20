import { z } from 'zod';
export const MaintenanceAnswerBooleanFindUniqueResultSchema = z.nullable(z.object({
  id: z.string(),
  value: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
  protocol: z.unknown(),
  protocolId: z.string(),
  question: z.unknown(),
  questionId: z.string()
}));