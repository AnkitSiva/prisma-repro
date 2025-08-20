import { z } from 'zod';
import { MaintenanceTypeSelectObjectSchema } from './objects/MaintenanceTypeSelect.schema';
import { MaintenanceTypeIncludeObjectSchema } from './objects/MaintenanceTypeInclude.schema';
import { MaintenanceTypeUpdateInputObjectSchema } from './objects/MaintenanceTypeUpdateInput.schema';
import { MaintenanceTypeUncheckedUpdateInputObjectSchema } from './objects/MaintenanceTypeUncheckedUpdateInput.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './objects/MaintenanceTypeWhereUniqueInput.schema'

export const MaintenanceTypeUpdateOneSchema = z.object({ select: MaintenanceTypeSelectObjectSchema.optional(), include: MaintenanceTypeIncludeObjectSchema.optional(), data: z.union([MaintenanceTypeUpdateInputObjectSchema, MaintenanceTypeUncheckedUpdateInputObjectSchema]), where: MaintenanceTypeWhereUniqueInputObjectSchema  })