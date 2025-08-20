import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { DateTimeNullableFilterObjectSchema } from './DateTimeNullableFilter.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { MaintenanceScalarRelationFilterObjectSchema } from './MaintenanceScalarRelationFilter.schema';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema';
import { UserScalarRelationFilterObjectSchema } from './UserScalarRelationFilter.schema';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema';
import { MaintenanceAnswerBooleanListRelationFilterObjectSchema } from './MaintenanceAnswerBooleanListRelationFilter.schema';
import { MaintenanceAnswerTextListRelationFilterObjectSchema } from './MaintenanceAnswerTextListRelationFilter.schema';
import { MaintenanceAnswerDateListRelationFilterObjectSchema } from './MaintenanceAnswerDateListRelationFilter.schema'

export const MaintenanceProtocolWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolWhereInput, Prisma.MaintenanceProtocolWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceProtocolWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceProtocolWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).array()]).optional(),
  revision: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  signatureUrl: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  signedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  signedBy: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  maintenanceId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  createdById: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenance: z.union([z.lazy(() => MaintenanceScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema)]).optional(),
  createdBy: z.union([z.lazy(() => UserScalarRelationFilterObjectSchema), z.lazy(() => UserWhereInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanListRelationFilterObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextListRelationFilterObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateListRelationFilterObjectSchema).optional()
}).strict();
export const MaintenanceProtocolWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceProtocolWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceProtocolWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).array()]).optional(),
  revision: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  signatureUrl: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  signedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  signedBy: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  maintenanceId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  createdById: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenance: z.union([z.lazy(() => MaintenanceScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema)]).optional(),
  createdBy: z.union([z.lazy(() => UserScalarRelationFilterObjectSchema), z.lazy(() => UserWhereInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanListRelationFilterObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextListRelationFilterObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateListRelationFilterObjectSchema).optional()
}).strict();
