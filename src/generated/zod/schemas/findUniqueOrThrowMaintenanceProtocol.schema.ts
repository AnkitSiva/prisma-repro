import { z } from 'zod';
import { MaintenanceProtocolSelectObjectSchema } from './objects/MaintenanceProtocolSelect.schema';
import { MaintenanceProtocolIncludeObjectSchema } from './objects/MaintenanceProtocolInclude.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './objects/MaintenanceProtocolWhereUniqueInput.schema'

export const MaintenanceProtocolFindUniqueOrThrowSchema = z.object({ select: MaintenanceProtocolSelectObjectSchema.optional(), include: MaintenanceProtocolIncludeObjectSchema.optional(), where: MaintenanceProtocolWhereUniqueInputObjectSchema })