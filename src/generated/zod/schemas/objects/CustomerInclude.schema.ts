import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyArgsObjectSchema } from './CompanyArgs.schema';
import { EquipmentFindManySchema } from '../findManyEquipment.schema';
import { CustomerCountOutputTypeArgsObjectSchema } from './CustomerCountOutputTypeArgs.schema'

export const CustomerIncludeObjectSchema: z.ZodType<Prisma.CustomerInclude, Prisma.CustomerInclude> = z.object({
  company: z.union([z.boolean(), z.lazy(() => CompanyArgsObjectSchema)]).optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CustomerCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const CustomerIncludeObjectZodSchema = z.object({
  company: z.union([z.boolean(), z.lazy(() => CompanyArgsObjectSchema)]).optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CustomerCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
