import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateNestedOneWithoutCreatedProtocolsInputObjectSchema } from './UserCreateNestedOneWithoutCreatedProtocolsInput.schema';
import { MaintenanceAnswerBooleanCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanCreateNestedManyWithoutProtocolInput.schema';
import { MaintenanceAnswerTextCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextCreateNestedManyWithoutProtocolInput.schema';
import { MaintenanceAnswerDateCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateCreateNestedManyWithoutProtocolInput.schema'

export const MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateWithoutMaintenanceInput, Prisma.MaintenanceProtocolCreateWithoutMaintenanceInput> = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  createdBy: z.lazy(() => UserCreateNestedOneWithoutCreatedProtocolsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutProtocolInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolCreateWithoutMaintenanceInputObjectZodSchema = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  createdBy: z.lazy(() => UserCreateNestedOneWithoutCreatedProtocolsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutProtocolInputObjectSchema).optional()
}).strict();
