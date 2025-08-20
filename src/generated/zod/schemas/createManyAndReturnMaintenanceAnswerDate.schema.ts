import { z } from 'zod';
import { MaintenanceAnswerDateSelectObjectSchema } from './objects/MaintenanceAnswerDateSelect.schema';
import { MaintenanceAnswerDateCreateManyInputObjectSchema } from './objects/MaintenanceAnswerDateCreateManyInput.schema'

export const MaintenanceAnswerDateCreateManyAndReturnSchema = z.object({ select: MaintenanceAnswerDateSelectObjectSchema.optional(), data: z.union([ MaintenanceAnswerDateCreateManyInputObjectSchema, z.array(MaintenanceAnswerDateCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() }).strict()