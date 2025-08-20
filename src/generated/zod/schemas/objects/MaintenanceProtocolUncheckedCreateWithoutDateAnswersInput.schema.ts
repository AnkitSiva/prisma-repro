import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInput.schema'

export const MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUncheckedCreateWithoutDateAnswersInput, Prisma.MaintenanceProtocolUncheckedCreateWithoutDateAnswersInput> = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceId: z.string(),
  createdById: z.string(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceId: z.string(),
  createdById: z.string(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional()
}).strict();
