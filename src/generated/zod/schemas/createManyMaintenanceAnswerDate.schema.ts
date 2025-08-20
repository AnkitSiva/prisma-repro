import { z } from 'zod';
import { MaintenanceAnswerDateCreateManyInputObjectSchema } from './objects/MaintenanceAnswerDateCreateManyInput.schema'

export const MaintenanceAnswerDateCreateManySchema = z.object({ data: z.union([ MaintenanceAnswerDateCreateManyInputObjectSchema, z.array(MaintenanceAnswerDateCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() })