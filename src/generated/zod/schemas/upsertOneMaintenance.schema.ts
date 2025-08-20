import { z } from 'zod';
import { MaintenanceSelectObjectSchema } from './objects/MaintenanceSelect.schema';
import { MaintenanceIncludeObjectSchema } from './objects/MaintenanceInclude.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './objects/MaintenanceWhereUniqueInput.schema';
import { MaintenanceCreateInputObjectSchema } from './objects/MaintenanceCreateInput.schema';
import { MaintenanceUncheckedCreateInputObjectSchema } from './objects/MaintenanceUncheckedCreateInput.schema';
import { MaintenanceUpdateInputObjectSchema } from './objects/MaintenanceUpdateInput.schema';
import { MaintenanceUncheckedUpdateInputObjectSchema } from './objects/MaintenanceUncheckedUpdateInput.schema'

export const MaintenanceUpsertSchema = z.object({ select: MaintenanceSelectObjectSchema.optional(), include: MaintenanceIncludeObjectSchema.optional(), where: MaintenanceWhereUniqueInputObjectSchema, create: z.union([ MaintenanceCreateInputObjectSchema, MaintenanceUncheckedCreateInputObjectSchema ]), update: z.union([ MaintenanceUpdateInputObjectSchema, MaintenanceUncheckedUpdateInputObjectSchema ])  })