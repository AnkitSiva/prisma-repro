import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { CompanyIncludeObjectSchema } from './objects/CompanyInclude.schema';
import { CompanyOrderByWithRelationInputObjectSchema } from './objects/CompanyOrderByWithRelationInput.schema';
import { CompanyWhereInputObjectSchema } from './objects/CompanyWhereInput.schema';
import { CompanyWhereUniqueInputObjectSchema } from './objects/CompanyWhereUniqueInput.schema';
import { CompanyScalarFieldEnumSchema } from './enums/CompanyScalarFieldEnum.schema';
import { UserArgsObjectSchema } from './objects/UserArgs.schema';
import { CustomerArgsObjectSchema } from './objects/CustomerArgs.schema';
import { CompanyCountOutputTypeArgsObjectSchema } from './objects/CompanyCountOutputTypeArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const CompanyFindFirstOrThrowSelectSchema: z.ZodType<Prisma.CompanySelect, Prisma.CompanySelect> = z.object({
    id: z.boolean().optional(),
    name: z.boolean().optional(),
    address: z.boolean().optional(),
    email: z.boolean().optional(),
    phone: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    users: z.boolean().optional(),
    customers: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const CompanyFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    name: z.boolean().optional(),
    address: z.boolean().optional(),
    email: z.boolean().optional(),
    phone: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    users: z.boolean().optional(),
    customers: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const CompanyFindFirstOrThrowSchema: z.ZodType<Prisma.CompanyFindFirstOrThrowArgs, Prisma.CompanyFindFirstOrThrowArgs> = z.object({ select: CompanyFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => CompanyIncludeObjectSchema.optional()), orderBy: z.union([CompanyOrderByWithRelationInputObjectSchema, CompanyOrderByWithRelationInputObjectSchema.array()]).optional(), where: CompanyWhereInputObjectSchema.optional(), cursor: CompanyWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([CompanyScalarFieldEnumSchema, CompanyScalarFieldEnumSchema.array()]).optional() }).strict();

export const CompanyFindFirstOrThrowZodSchema = z.object({ select: CompanyFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => CompanyIncludeObjectSchema.optional()), orderBy: z.union([CompanyOrderByWithRelationInputObjectSchema, CompanyOrderByWithRelationInputObjectSchema.array()]).optional(), where: CompanyWhereInputObjectSchema.optional(), cursor: CompanyWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([CompanyScalarFieldEnumSchema, CompanyScalarFieldEnumSchema.array()]).optional() }).strict();