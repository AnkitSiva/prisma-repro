import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeArgsObjectSchema } from './MaintenanceTypeArgs.schema';
import { MaintenanceAnswerBooleanFindManySchema } from '../findManyMaintenanceAnswerBoolean.schema';
import { MaintenanceAnswerTextFindManySchema } from '../findManyMaintenanceAnswerText.schema';
import { MaintenanceAnswerDateFindManySchema } from '../findManyMaintenanceAnswerDate.schema';
import { MaintenanceQuestionCountOutputTypeArgsObjectSchema } from './MaintenanceQuestionCountOutputTypeArgs.schema'

export const MaintenanceQuestionIncludeObjectSchema: z.ZodType<Prisma.MaintenanceQuestionInclude, Prisma.MaintenanceQuestionInclude> = z.object({
  maintenanceType: z.union([z.boolean(), z.lazy(() => MaintenanceTypeArgsObjectSchema)]).optional(),
  booleanAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerBooleanFindManySchema)]).optional(),
  textAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerTextFindManySchema)]).optional(),
  dateAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerDateFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceQuestionIncludeObjectZodSchema = z.object({
  maintenanceType: z.union([z.boolean(), z.lazy(() => MaintenanceTypeArgsObjectSchema)]).optional(),
  booleanAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerBooleanFindManySchema)]).optional(),
  textAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerTextFindManySchema)]).optional(),
  dateAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerDateFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
