import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateWithoutQuestionInput.schema'

export const MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateCreateOrConnectWithoutQuestionInput, Prisma.MaintenanceAnswerDateCreateOrConnectWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
