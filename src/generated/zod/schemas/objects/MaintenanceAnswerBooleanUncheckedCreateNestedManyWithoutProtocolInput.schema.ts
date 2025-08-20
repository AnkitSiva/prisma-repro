import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanCreateManyProtocolInputEnvelopeObjectSchema } from './MaintenanceAnswerBooleanCreateManyProtocolInputEnvelope.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema'

export const MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInput, Prisma.MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerBooleanCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerBooleanCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
