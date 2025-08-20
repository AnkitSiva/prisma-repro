import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolCreateWithoutMaintenanceInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutMaintenanceInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutMaintenanceInput.schema';
import { MaintenanceProtocolCreateManyMaintenanceInputEnvelopeObjectSchema } from './MaintenanceProtocolCreateManyMaintenanceInputEnvelope.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema'

export const MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInput, Prisma.MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceProtocolCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceProtocolCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
