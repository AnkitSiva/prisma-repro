import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceProtocolOrderByWithRelationInputObjectSchema } from './objects/MaintenanceProtocolOrderByWithRelationInput.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './objects/MaintenanceProtocolWhereInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './objects/MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolCountAggregateInputObjectSchema } from './objects/MaintenanceProtocolCountAggregateInput.schema'

export const MaintenanceProtocolCountSchema: z.ZodType<Prisma.MaintenanceProtocolCountArgs, Prisma.MaintenanceProtocolCountArgs> = z.object({ orderBy: z.union([MaintenanceProtocolOrderByWithRelationInputObjectSchema, MaintenanceProtocolOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceProtocolWhereInputObjectSchema.optional(), cursor: MaintenanceProtocolWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceProtocolCountAggregateInputObjectSchema ]).optional() }).strict();

export const MaintenanceProtocolCountZodSchema = z.object({ orderBy: z.union([MaintenanceProtocolOrderByWithRelationInputObjectSchema, MaintenanceProtocolOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceProtocolWhereInputObjectSchema.optional(), cursor: MaintenanceProtocolWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceProtocolCountAggregateInputObjectSchema ]).optional() }).strict();