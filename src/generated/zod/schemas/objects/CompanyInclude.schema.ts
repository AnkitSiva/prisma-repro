import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserFindManySchema } from '../findManyUser.schema';
import { CustomerFindManySchema } from '../findManyCustomer.schema';
import { CompanyCountOutputTypeArgsObjectSchema } from './CompanyCountOutputTypeArgs.schema'

export const CompanyIncludeObjectSchema: z.ZodType<Prisma.CompanyInclude, Prisma.CompanyInclude> = z.object({
  users: z.union([z.boolean(), z.lazy(() => UserFindManySchema)]).optional(),
  customers: z.union([z.boolean(), z.lazy(() => CustomerFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CompanyCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const CompanyIncludeObjectZodSchema = z.object({
  users: z.union([z.boolean(), z.lazy(() => UserFindManySchema)]).optional(),
  customers: z.union([z.boolean(), z.lazy(() => CustomerFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CompanyCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
