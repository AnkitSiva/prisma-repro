import { z } from 'zod';
// prettier-ignore
export const MaintenanceAnswerBooleanResultSchema = z.object({
    id: z.string(),
    value: z.boolean(),
    createdAt: z.date(),
    updatedAt: z.date(),
    protocol: z.unknown(),
    protocolId: z.string(),
    question: z.unknown(),
    questionId: z.string()
}).strict();

export type MaintenanceAnswerBooleanResultType = z.infer<typeof MaintenanceAnswerBooleanResultSchema>;
