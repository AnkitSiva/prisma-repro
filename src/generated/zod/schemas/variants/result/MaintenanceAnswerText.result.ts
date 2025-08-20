import { z } from 'zod';
// prettier-ignore
export const MaintenanceAnswerTextResultSchema = z.object({
    id: z.string(),
    value: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
    protocol: z.unknown(),
    protocolId: z.string(),
    question: z.unknown(),
    questionId: z.string()
}).strict();

export type MaintenanceAnswerTextResultType = z.infer<typeof MaintenanceAnswerTextResultSchema>;
