import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { EnumQuestionTypeFieldUpdateOperationsInputObjectSchema } from './EnumQuestionTypeFieldUpdateOperationsInput.schema';
import { BoolFieldUpdateOperationsInputObjectSchema } from './BoolFieldUpdateOperationsInput.schema';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema } from './MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema } from './MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInput.schema'

export const MaintenanceQuestionUncheckedUpdateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUncheckedUpdateInput, Prisma.MaintenanceQuestionUncheckedUpdateInput> = z.object({
  text: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  type: z.union([QuestionTypeSchema, z.lazy(() => EnumQuestionTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  required: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  order: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  maintenanceTypeId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUncheckedUpdateInputObjectZodSchema = z.object({
  text: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  type: z.union([QuestionTypeSchema, z.lazy(() => EnumQuestionTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  required: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  order: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  maintenanceTypeId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema).optional()
}).strict();
