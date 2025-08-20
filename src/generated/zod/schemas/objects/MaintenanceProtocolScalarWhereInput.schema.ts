import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { DateTimeNullableFilterObjectSchema } from './DateTimeNullableFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

export const MaintenanceProtocolScalarWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolScalarWhereInput, Prisma.MaintenanceProtocolScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  revision: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  signatureUrl: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  signedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  signedBy: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  maintenanceId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  createdById: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceProtocolScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  revision: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  signatureUrl: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  signedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  signedBy: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  maintenanceId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  createdById: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
