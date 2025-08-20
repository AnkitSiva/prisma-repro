import { z } from 'zod';
import { MaintenanceAnswerTextCreateManyInputObjectSchema } from './objects/MaintenanceAnswerTextCreateManyInput.schema'

export const MaintenanceAnswerTextCreateManySchema = z.object({ data: z.union([ MaintenanceAnswerTextCreateManyInputObjectSchema, z.array(MaintenanceAnswerTextCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() })