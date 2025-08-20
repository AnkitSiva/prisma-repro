import { z } from 'zod';
// prettier-ignore
export const MaintenanceAnswerDateResultSchema = z.object({
    id: z.string(),
    value: z.date(),
    createdAt: z.date(),
    updatedAt: z.date(),
    protocol: z.unknown(),
    protocolId: z.string(),
    question: z.unknown(),
    questionId: z.string()
}).strict();

export type MaintenanceAnswerDateResultType = z.infer<typeof MaintenanceAnswerDateResultSchema>;
