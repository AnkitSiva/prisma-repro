import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateOrConnectWithoutQuestionInput.schema';
import { MaintenanceAnswerTextCreateManyQuestionInputEnvelopeObjectSchema } from './MaintenanceAnswerTextCreateManyQuestionInputEnvelope.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema'

export const MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInput, Prisma.MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerTextCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerTextCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
