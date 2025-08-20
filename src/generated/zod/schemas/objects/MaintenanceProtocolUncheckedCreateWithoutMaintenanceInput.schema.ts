import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInput.schema';
import { MaintenanceAnswerDateUncheckedCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateNestedManyWithoutProtocolInput.schema'

export const MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUncheckedCreateWithoutMaintenanceInput, Prisma.MaintenanceProtocolUncheckedCreateWithoutMaintenanceInput> = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  createdById: z.string(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectZodSchema = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  createdById: z.string(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedCreateNestedManyWithoutProtocolInputObjectSchema).optional()
}).strict();
