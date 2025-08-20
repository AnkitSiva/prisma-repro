import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolCreateWithoutCreatedByInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutCreatedByInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutCreatedByInput.schema';
import { MaintenanceProtocolCreateManyCreatedByInputEnvelopeObjectSchema } from './MaintenanceProtocolCreateManyCreatedByInputEnvelope.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema'

export const MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInput, Prisma.MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema).array(), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceProtocolCreateManyCreatedByInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceProtocolUncheckedCreateNestedManyWithoutCreatedByInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema).array(), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceProtocolCreateManyCreatedByInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
