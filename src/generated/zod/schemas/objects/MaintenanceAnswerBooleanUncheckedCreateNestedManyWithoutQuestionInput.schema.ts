import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanCreateManyQuestionInputEnvelopeObjectSchema } from './MaintenanceAnswerBooleanCreateManyQuestionInputEnvelope.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema'

export const MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInput, Prisma.MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerBooleanCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerBooleanCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
