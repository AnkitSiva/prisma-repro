import { z } from 'zod';
import { MaintenanceSelectObjectSchema } from './objects/MaintenanceSelect.schema';
import { MaintenanceIncludeObjectSchema } from './objects/MaintenanceInclude.schema';
import { MaintenanceCreateInputObjectSchema } from './objects/MaintenanceCreateInput.schema';
import { MaintenanceUncheckedCreateInputObjectSchema } from './objects/MaintenanceUncheckedCreateInput.schema'

export const MaintenanceCreateOneSchema = z.object({ select: MaintenanceSelectObjectSchema.optional(), include: MaintenanceIncludeObjectSchema.optional(), data: z.union([MaintenanceCreateInputObjectSchema, MaintenanceUncheckedCreateInputObjectSchema])  })