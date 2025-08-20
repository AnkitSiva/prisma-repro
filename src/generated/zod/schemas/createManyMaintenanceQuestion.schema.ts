import { z } from 'zod';
import { MaintenanceQuestionCreateManyInputObjectSchema } from './objects/MaintenanceQuestionCreateManyInput.schema'

export const MaintenanceQuestionCreateManySchema = z.object({ data: z.union([ MaintenanceQuestionCreateManyInputObjectSchema, z.array(MaintenanceQuestionCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() })