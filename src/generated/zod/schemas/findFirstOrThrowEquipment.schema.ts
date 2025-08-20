import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { EquipmentIncludeObjectSchema } from './objects/EquipmentInclude.schema';
import { EquipmentOrderByWithRelationInputObjectSchema } from './objects/EquipmentOrderByWithRelationInput.schema';
import { EquipmentWhereInputObjectSchema } from './objects/EquipmentWhereInput.schema';
import { EquipmentWhereUniqueInputObjectSchema } from './objects/EquipmentWhereUniqueInput.schema';
import { EquipmentScalarFieldEnumSchema } from './enums/EquipmentScalarFieldEnum.schema';
import { CustomerArgsObjectSchema } from './objects/CustomerArgs.schema';
import { FileArgsObjectSchema } from './objects/FileArgs.schema';
import { MaintenanceArgsObjectSchema } from './objects/MaintenanceArgs.schema';
import { MaintenanceTypeArgsObjectSchema } from './objects/MaintenanceTypeArgs.schema';
import { EquipmentCountOutputTypeArgsObjectSchema } from './objects/EquipmentCountOutputTypeArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const EquipmentFindFirstOrThrowSelectSchema: z.ZodType<Prisma.EquipmentSelect, Prisma.EquipmentSelect> = z.object({
    id: z.boolean().optional(),
    name: z.boolean().optional(),
    description: z.boolean().optional(),
    mainPhotoUrl: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    customer: z.boolean().optional(),
    customerId: z.boolean().optional(),
    files: z.boolean().optional(),
    maintenances: z.boolean().optional(),
    maintenanceTypes: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const EquipmentFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    name: z.boolean().optional(),
    description: z.boolean().optional(),
    mainPhotoUrl: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    customer: z.boolean().optional(),
    customerId: z.boolean().optional(),
    files: z.boolean().optional(),
    maintenances: z.boolean().optional(),
    maintenanceTypes: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const EquipmentFindFirstOrThrowSchema: z.ZodType<Prisma.EquipmentFindFirstOrThrowArgs, Prisma.EquipmentFindFirstOrThrowArgs> = z.object({ select: EquipmentFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => EquipmentIncludeObjectSchema.optional()), orderBy: z.union([EquipmentOrderByWithRelationInputObjectSchema, EquipmentOrderByWithRelationInputObjectSchema.array()]).optional(), where: EquipmentWhereInputObjectSchema.optional(), cursor: EquipmentWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([EquipmentScalarFieldEnumSchema, EquipmentScalarFieldEnumSchema.array()]).optional() }).strict();

export const EquipmentFindFirstOrThrowZodSchema = z.object({ select: EquipmentFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => EquipmentIncludeObjectSchema.optional()), orderBy: z.union([EquipmentOrderByWithRelationInputObjectSchema, EquipmentOrderByWithRelationInputObjectSchema.array()]).optional(), where: EquipmentWhereInputObjectSchema.optional(), cursor: EquipmentWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([EquipmentScalarFieldEnumSchema, EquipmentScalarFieldEnumSchema.array()]).optional() }).strict();