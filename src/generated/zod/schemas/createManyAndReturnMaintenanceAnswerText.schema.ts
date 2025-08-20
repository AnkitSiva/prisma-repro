import { z } from 'zod';
import { MaintenanceAnswerTextSelectObjectSchema } from './objects/MaintenanceAnswerTextSelect.schema';
import { MaintenanceAnswerTextCreateManyInputObjectSchema } from './objects/MaintenanceAnswerTextCreateManyInput.schema'

export const MaintenanceAnswerTextCreateManyAndReturnSchema = z.object({ select: MaintenanceAnswerTextSelectObjectSchema.optional(), data: z.union([ MaintenanceAnswerTextCreateManyInputObjectSchema, z.array(MaintenanceAnswerTextCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() }).strict()