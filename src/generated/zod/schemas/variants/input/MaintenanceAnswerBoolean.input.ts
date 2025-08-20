import { z } from 'zod';
// prettier-ignore
export const MaintenanceAnswerBooleanInputSchema = z.object({
    value: z.boolean(),
    protocol: z.unknown(),
    protocolId: z.string(),
    question: z.unknown(),
    questionId: z.string()
}).strict();

export type MaintenanceAnswerBooleanInputType = z.infer<typeof MaintenanceAnswerBooleanInputSchema>;
