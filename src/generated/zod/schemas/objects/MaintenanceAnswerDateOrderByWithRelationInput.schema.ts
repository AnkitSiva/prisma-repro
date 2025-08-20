import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { MaintenanceProtocolOrderByWithRelationInputObjectSchema } from './MaintenanceProtocolOrderByWithRelationInput.schema';
import { MaintenanceQuestionOrderByWithRelationInputObjectSchema } from './MaintenanceQuestionOrderByWithRelationInput.schema'

export const MaintenanceAnswerDateOrderByWithRelationInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateOrderByWithRelationInput, Prisma.MaintenanceAnswerDateOrderByWithRelationInput> = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional(),
  protocol: z.lazy(() => MaintenanceProtocolOrderByWithRelationInputObjectSchema).optional(),
  question: z.lazy(() => MaintenanceQuestionOrderByWithRelationInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerDateOrderByWithRelationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional(),
  protocol: z.lazy(() => MaintenanceProtocolOrderByWithRelationInputObjectSchema).optional(),
  question: z.lazy(() => MaintenanceQuestionOrderByWithRelationInputObjectSchema).optional()
}).strict();
