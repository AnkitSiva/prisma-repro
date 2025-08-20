import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceTypeIncludeObjectSchema } from './objects/MaintenanceTypeInclude.schema';
import { MaintenanceTypeOrderByWithRelationInputObjectSchema } from './objects/MaintenanceTypeOrderByWithRelationInput.schema';
import { MaintenanceTypeWhereInputObjectSchema } from './objects/MaintenanceTypeWhereInput.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './objects/MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeScalarFieldEnumSchema } from './enums/MaintenanceTypeScalarFieldEnum.schema';
import { EquipmentArgsObjectSchema } from './objects/EquipmentArgs.schema';
import { MaintenanceQuestionArgsObjectSchema } from './objects/MaintenanceQuestionArgs.schema';
import { MaintenanceArgsObjectSchema } from './objects/MaintenanceArgs.schema';
import { MaintenanceTypeCountOutputTypeArgsObjectSchema } from './objects/MaintenanceTypeCountOutputTypeArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const MaintenanceTypeFindFirstOrThrowSelectSchema: z.ZodType<Prisma.MaintenanceTypeSelect, Prisma.MaintenanceTypeSelect> = z.object({
    id: z.boolean().optional(),
    name: z.boolean().optional(),
    description: z.boolean().optional(),
    intervalType: z.boolean().optional(),
    intervalValue: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    equipment: z.boolean().optional(),
    equipmentId: z.boolean().optional(),
    questions: z.boolean().optional(),
    maintenances: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const MaintenanceTypeFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    name: z.boolean().optional(),
    description: z.boolean().optional(),
    intervalType: z.boolean().optional(),
    intervalValue: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    equipment: z.boolean().optional(),
    equipmentId: z.boolean().optional(),
    questions: z.boolean().optional(),
    maintenances: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const MaintenanceTypeFindFirstOrThrowSchema: z.ZodType<Prisma.MaintenanceTypeFindFirstOrThrowArgs, Prisma.MaintenanceTypeFindFirstOrThrowArgs> = z.object({ select: MaintenanceTypeFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceTypeIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceTypeOrderByWithRelationInputObjectSchema, MaintenanceTypeOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceTypeWhereInputObjectSchema.optional(), cursor: MaintenanceTypeWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceTypeScalarFieldEnumSchema, MaintenanceTypeScalarFieldEnumSchema.array()]).optional() }).strict();

export const MaintenanceTypeFindFirstOrThrowZodSchema = z.object({ select: MaintenanceTypeFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceTypeIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceTypeOrderByWithRelationInputObjectSchema, MaintenanceTypeOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceTypeWhereInputObjectSchema.optional(), cursor: MaintenanceTypeWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceTypeScalarFieldEnumSchema, MaintenanceTypeScalarFieldEnumSchema.array()]).optional() }).strict();