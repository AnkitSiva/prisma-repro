import { z } from 'zod';
import { MaintenanceAnswerBooleanSelectObjectSchema } from './objects/MaintenanceAnswerBooleanSelect.schema';
import { MaintenanceAnswerBooleanCreateManyInputObjectSchema } from './objects/MaintenanceAnswerBooleanCreateManyInput.schema'

export const MaintenanceAnswerBooleanCreateManyAndReturnSchema = z.object({ select: MaintenanceAnswerBooleanSelectObjectSchema.optional(), data: z.union([ MaintenanceAnswerBooleanCreateManyInputObjectSchema, z.array(MaintenanceAnswerBooleanCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() }).strict()