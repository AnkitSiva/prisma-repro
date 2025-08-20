import { z } from 'zod';
// prettier-ignore
export const MaintenanceAnswerTextInputSchema = z.object({
    value: z.string(),
    protocol: z.unknown(),
    protocolId: z.string(),
    question: z.unknown(),
    questionId: z.string()
}).strict();

export type MaintenanceAnswerTextInputType = z.infer<typeof MaintenanceAnswerTextInputSchema>;
