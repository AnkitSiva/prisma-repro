import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { MaintenanceOrderByWithRelationInputObjectSchema } from './MaintenanceOrderByWithRelationInput.schema';
import { UserOrderByWithRelationInputObjectSchema } from './UserOrderByWithRelationInput.schema';
import { MaintenanceAnswerBooleanOrderByRelationAggregateInputObjectSchema } from './MaintenanceAnswerBooleanOrderByRelationAggregateInput.schema';
import { MaintenanceAnswerTextOrderByRelationAggregateInputObjectSchema } from './MaintenanceAnswerTextOrderByRelationAggregateInput.schema';
import { MaintenanceAnswerDateOrderByRelationAggregateInputObjectSchema } from './MaintenanceAnswerDateOrderByRelationAggregateInput.schema'

export const MaintenanceProtocolOrderByWithRelationInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolOrderByWithRelationInput, Prisma.MaintenanceProtocolOrderByWithRelationInput> = z.object({
  id: SortOrderSchema.optional(),
  revision: SortOrderSchema.optional(),
  signatureUrl: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  signedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  signedBy: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  completedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  createdById: SortOrderSchema.optional(),
  maintenance: z.lazy(() => MaintenanceOrderByWithRelationInputObjectSchema).optional(),
  createdBy: z.lazy(() => UserOrderByWithRelationInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanOrderByRelationAggregateInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextOrderByRelationAggregateInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateOrderByRelationAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolOrderByWithRelationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  revision: SortOrderSchema.optional(),
  signatureUrl: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  signedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  signedBy: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  completedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  createdById: SortOrderSchema.optional(),
  maintenance: z.lazy(() => MaintenanceOrderByWithRelationInputObjectSchema).optional(),
  createdBy: z.lazy(() => UserOrderByWithRelationInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanOrderByRelationAggregateInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextOrderByRelationAggregateInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateOrderByRelationAggregateInputObjectSchema).optional()
}).strict();
