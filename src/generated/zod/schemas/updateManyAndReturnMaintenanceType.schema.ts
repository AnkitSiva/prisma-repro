import { z } from 'zod';
import { MaintenanceTypeSelectObjectSchema } from './objects/MaintenanceTypeSelect.schema';
import { MaintenanceTypeUpdateManyMutationInputObjectSchema } from './objects/MaintenanceTypeUpdateManyMutationInput.schema';
import { MaintenanceTypeWhereInputObjectSchema } from './objects/MaintenanceTypeWhereInput.schema'

export const MaintenanceTypeUpdateManyAndReturnSchema = z.object({ select: MaintenanceTypeSelectObjectSchema.optional(), data: MaintenanceTypeUpdateManyMutationInputObjectSchema, where: MaintenanceTypeWhereInputObjectSchema.optional()  }).strict()