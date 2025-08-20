import { z } from 'zod';
import { MaintenanceSelectObjectSchema } from './objects/MaintenanceSelect.schema';
import { MaintenanceUpdateManyMutationInputObjectSchema } from './objects/MaintenanceUpdateManyMutationInput.schema';
import { MaintenanceWhereInputObjectSchema } from './objects/MaintenanceWhereInput.schema'

export const MaintenanceUpdateManyAndReturnSchema = z.object({ select: MaintenanceSelectObjectSchema.optional(), data: MaintenanceUpdateManyMutationInputObjectSchema, where: MaintenanceWhereInputObjectSchema.optional()  }).strict()