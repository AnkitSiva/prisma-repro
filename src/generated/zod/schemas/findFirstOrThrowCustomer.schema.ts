import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { CustomerIncludeObjectSchema } from './objects/CustomerInclude.schema';
import { CustomerOrderByWithRelationInputObjectSchema } from './objects/CustomerOrderByWithRelationInput.schema';
import { CustomerWhereInputObjectSchema } from './objects/CustomerWhereInput.schema';
import { CustomerWhereUniqueInputObjectSchema } from './objects/CustomerWhereUniqueInput.schema';
import { CustomerScalarFieldEnumSchema } from './enums/CustomerScalarFieldEnum.schema';
import { CompanyArgsObjectSchema } from './objects/CompanyArgs.schema';
import { EquipmentArgsObjectSchema } from './objects/EquipmentArgs.schema';
import { CustomerCountOutputTypeArgsObjectSchema } from './objects/CustomerCountOutputTypeArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const CustomerFindFirstOrThrowSelectSchema: z.ZodType<Prisma.CustomerSelect, Prisma.CustomerSelect> = z.object({
    id: z.boolean().optional(),
    name: z.boolean().optional(),
    address: z.boolean().optional(),
    email: z.boolean().optional(),
    phone: z.boolean().optional(),
    contactPerson: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    company: z.boolean().optional(),
    companyId: z.boolean().optional(),
    equipment: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const CustomerFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    name: z.boolean().optional(),
    address: z.boolean().optional(),
    email: z.boolean().optional(),
    phone: z.boolean().optional(),
    contactPerson: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    company: z.boolean().optional(),
    companyId: z.boolean().optional(),
    equipment: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const CustomerFindFirstOrThrowSchema: z.ZodType<Prisma.CustomerFindFirstOrThrowArgs, Prisma.CustomerFindFirstOrThrowArgs> = z.object({ select: CustomerFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => CustomerIncludeObjectSchema.optional()), orderBy: z.union([CustomerOrderByWithRelationInputObjectSchema, CustomerOrderByWithRelationInputObjectSchema.array()]).optional(), where: CustomerWhereInputObjectSchema.optional(), cursor: CustomerWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([CustomerScalarFieldEnumSchema, CustomerScalarFieldEnumSchema.array()]).optional() }).strict();

export const CustomerFindFirstOrThrowZodSchema = z.object({ select: CustomerFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => CustomerIncludeObjectSchema.optional()), orderBy: z.union([CustomerOrderByWithRelationInputObjectSchema, CustomerOrderByWithRelationInputObjectSchema.array()]).optional(), where: CustomerWhereInputObjectSchema.optional(), cursor: CustomerWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([CustomerScalarFieldEnumSchema, CustomerScalarFieldEnumSchema.array()]).optional() }).strict();