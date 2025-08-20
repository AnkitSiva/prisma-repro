import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceOrderByWithRelationInputObjectSchema } from './objects/MaintenanceOrderByWithRelationInput.schema';
import { MaintenanceWhereInputObjectSchema } from './objects/MaintenanceWhereInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './objects/MaintenanceWhereUniqueInput.schema';
import { MaintenanceCountAggregateInputObjectSchema } from './objects/MaintenanceCountAggregateInput.schema'

export const MaintenanceCountSchema: z.ZodType<Prisma.MaintenanceCountArgs, Prisma.MaintenanceCountArgs> = z.object({ orderBy: z.union([MaintenanceOrderByWithRelationInputObjectSchema, MaintenanceOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceWhereInputObjectSchema.optional(), cursor: MaintenanceWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceCountAggregateInputObjectSchema ]).optional() }).strict();

export const MaintenanceCountZodSchema = z.object({ orderBy: z.union([MaintenanceOrderByWithRelationInputObjectSchema, MaintenanceOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceWhereInputObjectSchema.optional(), cursor: MaintenanceWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceCountAggregateInputObjectSchema ]).optional() }).strict();