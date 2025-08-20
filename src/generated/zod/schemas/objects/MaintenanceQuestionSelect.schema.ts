import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeArgsObjectSchema } from './MaintenanceTypeArgs.schema';
import { MaintenanceAnswerBooleanFindManySchema } from '../findManyMaintenanceAnswerBoolean.schema';
import { MaintenanceAnswerTextFindManySchema } from '../findManyMaintenanceAnswerText.schema';
import { MaintenanceAnswerDateFindManySchema } from '../findManyMaintenanceAnswerDate.schema';
import { MaintenanceQuestionCountOutputTypeArgsObjectSchema } from './MaintenanceQuestionCountOutputTypeArgs.schema'

export const MaintenanceQuestionSelectObjectSchema: z.ZodType<Prisma.MaintenanceQuestionSelect, Prisma.MaintenanceQuestionSelect> = z.object({
  id: z.boolean().optional(),
  text: z.boolean().optional(),
  type: z.boolean().optional(),
  required: z.boolean().optional(),
  order: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  maintenanceType: z.union([z.boolean(), z.lazy(() => MaintenanceTypeArgsObjectSchema)]).optional(),
  maintenanceTypeId: z.boolean().optional(),
  booleanAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerBooleanFindManySchema)]).optional(),
  textAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerTextFindManySchema)]).optional(),
  dateAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerDateFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceQuestionSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  text: z.boolean().optional(),
  type: z.boolean().optional(),
  required: z.boolean().optional(),
  order: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  maintenanceType: z.union([z.boolean(), z.lazy(() => MaintenanceTypeArgsObjectSchema)]).optional(),
  maintenanceTypeId: z.boolean().optional(),
  booleanAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerBooleanFindManySchema)]).optional(),
  textAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerTextFindManySchema)]).optional(),
  dateAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerDateFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
