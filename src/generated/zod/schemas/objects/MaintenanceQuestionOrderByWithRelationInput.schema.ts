import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { MaintenanceTypeOrderByWithRelationInputObjectSchema } from './MaintenanceTypeOrderByWithRelationInput.schema';
import { MaintenanceAnswerBooleanOrderByRelationAggregateInputObjectSchema } from './MaintenanceAnswerBooleanOrderByRelationAggregateInput.schema';
import { MaintenanceAnswerTextOrderByRelationAggregateInputObjectSchema } from './MaintenanceAnswerTextOrderByRelationAggregateInput.schema';
import { MaintenanceAnswerDateOrderByRelationAggregateInputObjectSchema } from './MaintenanceAnswerDateOrderByRelationAggregateInput.schema'

export const MaintenanceQuestionOrderByWithRelationInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionOrderByWithRelationInput, Prisma.MaintenanceQuestionOrderByWithRelationInput> = z.object({
  id: SortOrderSchema.optional(),
  text: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  required: SortOrderSchema.optional(),
  order: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeOrderByWithRelationInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanOrderByRelationAggregateInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextOrderByRelationAggregateInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateOrderByRelationAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionOrderByWithRelationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  text: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  required: SortOrderSchema.optional(),
  order: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeOrderByWithRelationInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanOrderByRelationAggregateInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextOrderByRelationAggregateInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateOrderByRelationAggregateInputObjectSchema).optional()
}).strict();
