import { z } from 'zod';
import { MaintenanceSelectObjectSchema } from './objects/MaintenanceSelect.schema';
import { MaintenanceIncludeObjectSchema } from './objects/MaintenanceInclude.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './objects/MaintenanceWhereUniqueInput.schema'

export const MaintenanceDeleteOneSchema = z.object({ select: MaintenanceSelectObjectSchema.optional(), include: MaintenanceIncludeObjectSchema.optional(), where: MaintenanceWhereUniqueInputObjectSchema  })