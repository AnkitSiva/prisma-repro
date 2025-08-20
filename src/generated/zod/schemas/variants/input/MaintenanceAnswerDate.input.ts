import { z } from 'zod';
// prettier-ignore
export const MaintenanceAnswerDateInputSchema = z.object({
    value: z.date(),
    protocol: z.unknown(),
    protocolId: z.string(),
    question: z.unknown(),
    questionId: z.string()
}).strict();

export type MaintenanceAnswerDateInputType = z.infer<typeof MaintenanceAnswerDateInputSchema>;
