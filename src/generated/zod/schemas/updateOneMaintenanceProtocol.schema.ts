import { z } from 'zod';
import { MaintenanceProtocolSelectObjectSchema } from './objects/MaintenanceProtocolSelect.schema';
import { MaintenanceProtocolIncludeObjectSchema } from './objects/MaintenanceProtocolInclude.schema';
import { MaintenanceProtocolUpdateInputObjectSchema } from './objects/MaintenanceProtocolUpdateInput.schema';
import { MaintenanceProtocolUncheckedUpdateInputObjectSchema } from './objects/MaintenanceProtocolUncheckedUpdateInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './objects/MaintenanceProtocolWhereUniqueInput.schema'

export const MaintenanceProtocolUpdateOneSchema = z.object({ select: MaintenanceProtocolSelectObjectSchema.optional(), include: MaintenanceProtocolIncludeObjectSchema.optional(), data: z.union([MaintenanceProtocolUpdateInputObjectSchema, MaintenanceProtocolUncheckedUpdateInputObjectSchema]), where: MaintenanceProtocolWhereUniqueInputObjectSchema  })