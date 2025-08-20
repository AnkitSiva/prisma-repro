import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInput.schema'

export const MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInput, Prisma.MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
