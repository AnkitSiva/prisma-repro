import { z } from 'zod';
import { MaintenanceProtocolWhereInputObjectSchema } from './objects/MaintenanceProtocolWhereInput.schema'

export const MaintenanceProtocolDeleteManySchema = z.object({ where: MaintenanceProtocolWhereInputObjectSchema.optional()  })