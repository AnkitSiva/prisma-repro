import { z } from 'zod';
import { QuestionTypeSchema } from '../../enums/QuestionType.schema';
// prettier-ignore
export const MaintenanceQuestionInputSchema = z.object({
    text: z.string(),
    type: QuestionTypeSchema,
    required: z.boolean(),
    order: z.number().int(),
    maintenanceType: z.unknown(),
    maintenanceTypeId: z.string(),
    booleanAnswers: z.array(z.unknown()),
    textAnswers: z.array(z.unknown()),
    dateAnswers: z.array(z.unknown())
}).strict();

export type MaintenanceQuestionInputType = z.infer<typeof MaintenanceQuestionInputSchema>;
