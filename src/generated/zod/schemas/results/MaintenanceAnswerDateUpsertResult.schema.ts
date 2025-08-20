import { z } from 'zod';
export const MaintenanceAnswerDateUpsertResultSchema = z.object({
  id: z.string(),
  value: z.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
  protocol: z.unknown(),
  protocolId: z.string(),
  question: z.unknown(),
  questionId: z.string()
});