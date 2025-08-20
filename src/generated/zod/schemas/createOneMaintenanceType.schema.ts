import { z } from 'zod';
import { MaintenanceTypeSelectObjectSchema } from './objects/MaintenanceTypeSelect.schema';
import { MaintenanceTypeIncludeObjectSchema } from './objects/MaintenanceTypeInclude.schema';
import { MaintenanceTypeCreateInputObjectSchema } from './objects/MaintenanceTypeCreateInput.schema';
import { MaintenanceTypeUncheckedCreateInputObjectSchema } from './objects/MaintenanceTypeUncheckedCreateInput.schema'

export const MaintenanceTypeCreateOneSchema = z.object({ select: MaintenanceTypeSelectObjectSchema.optional(), include: MaintenanceTypeIncludeObjectSchema.optional(), data: z.union([MaintenanceTypeCreateInputObjectSchema, MaintenanceTypeUncheckedCreateInputObjectSchema])  })