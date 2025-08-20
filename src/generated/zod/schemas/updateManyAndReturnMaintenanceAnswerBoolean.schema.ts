import { z } from 'zod';
import { MaintenanceAnswerBooleanSelectObjectSchema } from './objects/MaintenanceAnswerBooleanSelect.schema';
import { MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema } from './objects/MaintenanceAnswerBooleanUpdateManyMutationInput.schema';
import { MaintenanceAnswerBooleanWhereInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereInput.schema'

export const MaintenanceAnswerBooleanUpdateManyAndReturnSchema = z.object({ select: MaintenanceAnswerBooleanSelectObjectSchema.optional(), data: MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema, where: MaintenanceAnswerBooleanWhereInputObjectSchema.optional()  }).strict()