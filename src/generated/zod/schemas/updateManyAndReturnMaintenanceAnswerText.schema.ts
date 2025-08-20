import { z } from 'zod';
import { MaintenanceAnswerTextSelectObjectSchema } from './objects/MaintenanceAnswerTextSelect.schema';
import { MaintenanceAnswerTextUpdateManyMutationInputObjectSchema } from './objects/MaintenanceAnswerTextUpdateManyMutationInput.schema';
import { MaintenanceAnswerTextWhereInputObjectSchema } from './objects/MaintenanceAnswerTextWhereInput.schema'

export const MaintenanceAnswerTextUpdateManyAndReturnSchema = z.object({ select: MaintenanceAnswerTextSelectObjectSchema.optional(), data: MaintenanceAnswerTextUpdateManyMutationInputObjectSchema, where: MaintenanceAnswerTextWhereInputObjectSchema.optional()  }).strict()