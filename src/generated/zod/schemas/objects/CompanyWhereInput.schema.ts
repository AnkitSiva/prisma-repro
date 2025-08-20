import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { UserListRelationFilterObjectSchema } from './UserListRelationFilter.schema';
import { CustomerListRelationFilterObjectSchema } from './CustomerListRelationFilter.schema'

export const CompanyWhereInputObjectSchema: z.ZodType<Prisma.CompanyWhereInput, Prisma.CompanyWhereInput> = z.object({
  AND: z.union([z.lazy(() => CompanyWhereInputObjectSchema), z.lazy(() => CompanyWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => CompanyWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => CompanyWhereInputObjectSchema), z.lazy(() => CompanyWhereInputObjectSchema).array()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  address: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  email: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  phone: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  users: z.lazy(() => UserListRelationFilterObjectSchema).optional(),
  customers: z.lazy(() => CustomerListRelationFilterObjectSchema).optional()
}).strict();
export const CompanyWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => CompanyWhereInputObjectSchema), z.lazy(() => CompanyWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => CompanyWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => CompanyWhereInputObjectSchema), z.lazy(() => CompanyWhereInputObjectSchema).array()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  address: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  email: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  phone: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  users: z.lazy(() => UserListRelationFilterObjectSchema).optional(),
  customers: z.lazy(() => CustomerListRelationFilterObjectSchema).optional()
}).strict();
