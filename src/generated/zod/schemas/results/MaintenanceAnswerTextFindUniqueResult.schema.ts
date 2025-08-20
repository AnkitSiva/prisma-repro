import { z } from 'zod';
export const MaintenanceAnswerTextFindUniqueResultSchema = z.nullable(z.object({
  id: z.string(),
  value: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  protocol: z.unknown(),
  protocolId: z.string(),
  question: z.unknown(),
  questionId: z.string()
}));