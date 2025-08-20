import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextCreateOrConnectWithoutProtocolInput.schema';
import { MaintenanceAnswerTextCreateManyProtocolInputEnvelopeObjectSchema } from './MaintenanceAnswerTextCreateManyProtocolInputEnvelope.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema'

export const MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInput, Prisma.MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerTextCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerTextCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
