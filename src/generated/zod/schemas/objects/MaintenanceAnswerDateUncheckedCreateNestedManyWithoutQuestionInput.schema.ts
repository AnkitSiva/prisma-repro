import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateOrConnectWithoutQuestionInput.schema';
import { MaintenanceAnswerDateCreateManyQuestionInputEnvelopeObjectSchema } from './MaintenanceAnswerDateCreateManyQuestionInputEnvelope.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema'

export const MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInput, Prisma.MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerDateCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerDateCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
