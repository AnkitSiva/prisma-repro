import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { EnumQuestionTypeFieldUpdateOperationsInputObjectSchema } from './EnumQuestionTypeFieldUpdateOperationsInput.schema';
import { BoolFieldUpdateOperationsInputObjectSchema } from './BoolFieldUpdateOperationsInput.schema';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema } from './MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema } from './MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInput.schema'

export const MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInput, Prisma.MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInput> = z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  text: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  type: z.union([QuestionTypeSchema, z.lazy(() => EnumQuestionTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  required: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  order: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  createdAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  text: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  type: z.union([QuestionTypeSchema, z.lazy(() => EnumQuestionTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  required: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  order: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  createdAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional()
}).strict();
