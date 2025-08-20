import { z } from 'zod';
import { MaintenanceProtocolSelectObjectSchema } from './objects/MaintenanceProtocolSelect.schema';
import { MaintenanceProtocolUpdateManyMutationInputObjectSchema } from './objects/MaintenanceProtocolUpdateManyMutationInput.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './objects/MaintenanceProtocolWhereInput.schema'

export const MaintenanceProtocolUpdateManyAndReturnSchema = z.object({ select: MaintenanceProtocolSelectObjectSchema.optional(), data: MaintenanceProtocolUpdateManyMutationInputObjectSchema, where: MaintenanceProtocolWhereInputObjectSchema.optional()  }).strict()