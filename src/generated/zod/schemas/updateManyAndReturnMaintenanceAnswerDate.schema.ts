import { z } from 'zod';
import { MaintenanceAnswerDateSelectObjectSchema } from './objects/MaintenanceAnswerDateSelect.schema';
import { MaintenanceAnswerDateUpdateManyMutationInputObjectSchema } from './objects/MaintenanceAnswerDateUpdateManyMutationInput.schema';
import { MaintenanceAnswerDateWhereInputObjectSchema } from './objects/MaintenanceAnswerDateWhereInput.schema'

export const MaintenanceAnswerDateUpdateManyAndReturnSchema = z.object({ select: MaintenanceAnswerDateSelectObjectSchema.optional(), data: MaintenanceAnswerDateUpdateManyMutationInputObjectSchema, where: MaintenanceAnswerDateWhereInputObjectSchema.optional()  }).strict()