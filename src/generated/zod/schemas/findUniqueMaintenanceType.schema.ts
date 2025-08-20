import { z } from 'zod';
import { MaintenanceTypeSelectObjectSchema } from './objects/MaintenanceTypeSelect.schema';
import { MaintenanceTypeIncludeObjectSchema } from './objects/MaintenanceTypeInclude.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './objects/MaintenanceTypeWhereUniqueInput.schema'

export const MaintenanceTypeFindUniqueSchema = z.object({ select: MaintenanceTypeSelectObjectSchema.optional(), include: MaintenanceTypeIncludeObjectSchema.optional(), where: MaintenanceTypeWhereUniqueInputObjectSchema })