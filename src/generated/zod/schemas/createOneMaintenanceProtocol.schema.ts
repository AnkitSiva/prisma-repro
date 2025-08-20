import { z } from 'zod';
import { MaintenanceProtocolSelectObjectSchema } from './objects/MaintenanceProtocolSelect.schema';
import { MaintenanceProtocolIncludeObjectSchema } from './objects/MaintenanceProtocolInclude.schema';
import { MaintenanceProtocolCreateInputObjectSchema } from './objects/MaintenanceProtocolCreateInput.schema';
import { MaintenanceProtocolUncheckedCreateInputObjectSchema } from './objects/MaintenanceProtocolUncheckedCreateInput.schema'

export const MaintenanceProtocolCreateOneSchema = z.object({ select: MaintenanceProtocolSelectObjectSchema.optional(), include: MaintenanceProtocolIncludeObjectSchema.optional(), data: z.union([MaintenanceProtocolCreateInputObjectSchema, MaintenanceProtocolUncheckedCreateInputObjectSchema])  })