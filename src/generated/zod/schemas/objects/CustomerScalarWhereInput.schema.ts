import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

export const CustomerScalarWhereInputObjectSchema: z.ZodType<Prisma.CustomerScalarWhereInput, Prisma.CustomerScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => CustomerScalarWhereInputObjectSchema), z.lazy(() => CustomerScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => CustomerScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => CustomerScalarWhereInputObjectSchema), z.lazy(() => CustomerScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  address: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  email: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  phone: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  contactPerson: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  companyId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
export const CustomerScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => CustomerScalarWhereInputObjectSchema), z.lazy(() => CustomerScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => CustomerScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => CustomerScalarWhereInputObjectSchema), z.lazy(() => CustomerScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  address: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  email: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  phone: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  contactPerson: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  companyId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
