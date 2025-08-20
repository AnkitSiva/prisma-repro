import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyArgsObjectSchema } from './CompanyArgs.schema';
import { EquipmentFindManySchema } from '../findManyEquipment.schema';
import { CustomerCountOutputTypeArgsObjectSchema } from './CustomerCountOutputTypeArgs.schema'

export const CustomerSelectObjectSchema: z.ZodType<Prisma.CustomerSelect, Prisma.CustomerSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  address: z.boolean().optional(),
  email: z.boolean().optional(),
  phone: z.boolean().optional(),
  contactPerson: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  company: z.union([z.boolean(), z.lazy(() => CompanyArgsObjectSchema)]).optional(),
  companyId: z.boolean().optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CustomerCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const CustomerSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  address: z.boolean().optional(),
  email: z.boolean().optional(),
  phone: z.boolean().optional(),
  contactPerson: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  company: z.union([z.boolean(), z.lazy(() => CompanyArgsObjectSchema)]).optional(),
  companyId: z.boolean().optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => CustomerCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
