import { z } from 'zod';
import { MaintenanceAnswerBooleanCreateManyInputObjectSchema } from './objects/MaintenanceAnswerBooleanCreateManyInput.schema'

export const MaintenanceAnswerBooleanCreateManySchema = z.object({ data: z.union([ MaintenanceAnswerBooleanCreateManyInputObjectSchema, z.array(MaintenanceAnswerBooleanCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() })