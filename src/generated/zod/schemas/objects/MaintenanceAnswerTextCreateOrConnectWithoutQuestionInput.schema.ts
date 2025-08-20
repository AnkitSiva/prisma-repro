import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateWithoutQuestionInput.schema'

export const MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCreateOrConnectWithoutQuestionInput, Prisma.MaintenanceAnswerTextCreateOrConnectWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
