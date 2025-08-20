import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateNestedOneWithoutProtocolsInputObjectSchema } from './MaintenanceCreateNestedOneWithoutProtocolsInput.schema';
import { UserCreateNestedOneWithoutCreatedProtocolsInputObjectSchema } from './UserCreateNestedOneWithoutCreatedProtocolsInput.schema';
import { MaintenanceAnswerBooleanCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanCreateNestedManyWithoutProtocolInput.schema';
import { MaintenanceAnswerTextCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextCreateNestedManyWithoutProtocolInput.schema';
import { MaintenanceAnswerDateCreateNestedManyWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateCreateNestedManyWithoutProtocolInput.schema'

export const MaintenanceProtocolCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateInput, Prisma.MaintenanceProtocolCreateInput> = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutProtocolsInputObjectSchema),
  createdBy: z.lazy(() => UserCreateNestedOneWithoutCreatedProtocolsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutProtocolInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  revision: z.number().int().optional(),
  signatureUrl: z.string().nullish(),
  signedAt: z.date().nullish(),
  signedBy: z.string().nullish(),
  completedAt: z.date().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutProtocolsInputObjectSchema),
  createdBy: z.lazy(() => UserCreateNestedOneWithoutCreatedProtocolsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutProtocolInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutProtocolInputObjectSchema).optional()
}).strict();
