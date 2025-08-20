import { z } from 'zod';
import { MaintenanceSelectObjectSchema } from './objects/MaintenanceSelect.schema';
import { MaintenanceIncludeObjectSchema } from './objects/MaintenanceInclude.schema';
import { MaintenanceUpdateInputObjectSchema } from './objects/MaintenanceUpdateInput.schema';
import { MaintenanceUncheckedUpdateInputObjectSchema } from './objects/MaintenanceUncheckedUpdateInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './objects/MaintenanceWhereUniqueInput.schema'

export const MaintenanceUpdateOneSchema = z.object({ select: MaintenanceSelectObjectSchema.optional(), include: MaintenanceIncludeObjectSchema.optional(), data: z.union([MaintenanceUpdateInputObjectSchema, MaintenanceUncheckedUpdateInputObjectSchema]), where: MaintenanceWhereUniqueInputObjectSchema  })