import { z } from 'zod';
import { MaintenanceTypeSelectObjectSchema } from './objects/MaintenanceTypeSelect.schema';
import { MaintenanceTypeIncludeObjectSchema } from './objects/MaintenanceTypeInclude.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './objects/MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeCreateInputObjectSchema } from './objects/MaintenanceTypeCreateInput.schema';
import { MaintenanceTypeUncheckedCreateInputObjectSchema } from './objects/MaintenanceTypeUncheckedCreateInput.schema';
import { MaintenanceTypeUpdateInputObjectSchema } from './objects/MaintenanceTypeUpdateInput.schema';
import { MaintenanceTypeUncheckedUpdateInputObjectSchema } from './objects/MaintenanceTypeUncheckedUpdateInput.schema'

export const MaintenanceTypeUpsertSchema = z.object({ select: MaintenanceTypeSelectObjectSchema.optional(), include: MaintenanceTypeIncludeObjectSchema.optional(), where: MaintenanceTypeWhereUniqueInputObjectSchema, create: z.union([ MaintenanceTypeCreateInputObjectSchema, MaintenanceTypeUncheckedCreateInputObjectSchema ]), update: z.union([ MaintenanceTypeUpdateInputObjectSchema, MaintenanceTypeUncheckedUpdateInputObjectSchema ])  })