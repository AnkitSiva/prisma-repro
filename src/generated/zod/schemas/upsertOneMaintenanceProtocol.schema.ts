import { z } from 'zod';
import { MaintenanceProtocolSelectObjectSchema } from './objects/MaintenanceProtocolSelect.schema';
import { MaintenanceProtocolIncludeObjectSchema } from './objects/MaintenanceProtocolInclude.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './objects/MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolCreateInputObjectSchema } from './objects/MaintenanceProtocolCreateInput.schema';
import { MaintenanceProtocolUncheckedCreateInputObjectSchema } from './objects/MaintenanceProtocolUncheckedCreateInput.schema';
import { MaintenanceProtocolUpdateInputObjectSchema } from './objects/MaintenanceProtocolUpdateInput.schema';
import { MaintenanceProtocolUncheckedUpdateInputObjectSchema } from './objects/MaintenanceProtocolUncheckedUpdateInput.schema'

export const MaintenanceProtocolUpsertSchema = z.object({ select: MaintenanceProtocolSelectObjectSchema.optional(), include: MaintenanceProtocolIncludeObjectSchema.optional(), where: MaintenanceProtocolWhereUniqueInputObjectSchema, create: z.union([ MaintenanceProtocolCreateInputObjectSchema, MaintenanceProtocolUncheckedCreateInputObjectSchema ]), update: z.union([ MaintenanceProtocolUpdateInputObjectSchema, MaintenanceProtocolUncheckedUpdateInputObjectSchema ])  })