import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceTypeOrderByWithRelationInputObjectSchema } from './objects/MaintenanceTypeOrderByWithRelationInput.schema';
import { MaintenanceTypeWhereInputObjectSchema } from './objects/MaintenanceTypeWhereInput.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './objects/MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeCountAggregateInputObjectSchema } from './objects/MaintenanceTypeCountAggregateInput.schema'

export const MaintenanceTypeCountSchema: z.ZodType<Prisma.MaintenanceTypeCountArgs, Prisma.MaintenanceTypeCountArgs> = z.object({ orderBy: z.union([MaintenanceTypeOrderByWithRelationInputObjectSchema, MaintenanceTypeOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceTypeWhereInputObjectSchema.optional(), cursor: MaintenanceTypeWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceTypeCountAggregateInputObjectSchema ]).optional() }).strict();

export const MaintenanceTypeCountZodSchema = z.object({ orderBy: z.union([MaintenanceTypeOrderByWithRelationInputObjectSchema, MaintenanceTypeOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceTypeWhereInputObjectSchema.optional(), cursor: MaintenanceTypeWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceTypeCountAggregateInputObjectSchema ]).optional() }).strict();