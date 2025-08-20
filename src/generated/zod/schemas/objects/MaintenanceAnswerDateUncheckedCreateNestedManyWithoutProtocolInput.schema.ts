import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateCreateOrConnectWithoutProtocolInput.schema';
import { MaintenanceAnswerDateCreateManyProtocolInputEnvelopeObjectSchema } from './MaintenanceAnswerDateCreateManyProtocolInputEnvelope.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema'

export const MaintenanceAnswerDateUncheckedCreateNestedManyWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUncheckedCreateNestedManyWithoutProtocolInput, Prisma.MaintenanceAnswerDateUncheckedCreateNestedManyWithoutProtocolInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerDateCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerDateUncheckedCreateNestedManyWithoutProtocolInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerDateCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
