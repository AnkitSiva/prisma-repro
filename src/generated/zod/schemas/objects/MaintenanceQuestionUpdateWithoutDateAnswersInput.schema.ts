import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { EnumQuestionTypeFieldUpdateOperationsInputObjectSchema } from './EnumQuestionTypeFieldUpdateOperationsInput.schema';
import { BoolFieldUpdateOperationsInputObjectSchema } from './BoolFieldUpdateOperationsInput.schema';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { MaintenanceTypeUpdateOneRequiredWithoutQuestionsNestedInputObjectSchema } from './MaintenanceTypeUpdateOneRequiredWithoutQuestionsNestedInput.schema';
import { MaintenanceAnswerBooleanUpdateManyWithoutQuestionNestedInputObjectSchema } from './MaintenanceAnswerBooleanUpdateManyWithoutQuestionNestedInput.schema';
import { MaintenanceAnswerTextUpdateManyWithoutQuestionNestedInputObjectSchema } from './MaintenanceAnswerTextUpdateManyWithoutQuestionNestedInput.schema'

export const MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpdateWithoutDateAnswersInput, Prisma.MaintenanceQuestionUpdateWithoutDateAnswersInput> = z.object({
  text: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  type: z.union([QuestionTypeSchema, z.lazy(() => EnumQuestionTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  required: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  order: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeUpdateOneRequiredWithoutQuestionsNestedInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUpdateManyWithoutQuestionNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUpdateWithoutDateAnswersInputObjectZodSchema = z.object({
  text: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  type: z.union([QuestionTypeSchema, z.lazy(() => EnumQuestionTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  required: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  order: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeUpdateOneRequiredWithoutQuestionsNestedInputObjectSchema).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithoutQuestionNestedInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUpdateManyWithoutQuestionNestedInputObjectSchema).optional()
}).strict();
