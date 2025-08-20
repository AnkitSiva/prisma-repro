import { z } from 'zod';
export const MaintenanceQuestionFindFirstResultSchema = z.nullable(z.object({
  id: z.string(),
  text: z.string(),
  type: z.unknown(),
  required: z.boolean(),
  order: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
  maintenanceType: z.unknown(),
  maintenanceTypeId: z.string(),
  booleanAnswers: z.array(z.unknown()),
  textAnswers: z.array(z.unknown()),
  dateAnswers: z.array(z.unknown())
}));