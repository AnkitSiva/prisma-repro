import { z } from 'zod';
import { QuestionTypeSchema } from '../../enums/QuestionType.schema';
// prettier-ignore
export const MaintenanceQuestionResultSchema = z.object({
    id: z.string(),
    text: z.string(),
    type: QuestionTypeSchema,
    required: z.boolean(),
    order: z.number().int(),
    createdAt: z.date(),
    updatedAt: z.date(),
    maintenanceType: z.unknown(),
    maintenanceTypeId: z.string(),
    booleanAnswers: z.array(z.unknown()),
    textAnswers: z.array(z.unknown()),
    dateAnswers: z.array(z.unknown())
}).strict();

export type MaintenanceQuestionResultType = z.infer<typeof MaintenanceQuestionResultSchema>;
