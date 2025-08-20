import { z } from 'zod';
import { MaintenanceQuestionSelectObjectSchema } from './objects/MaintenanceQuestionSelect.schema';
import { MaintenanceQuestionCreateManyInputObjectSchema } from './objects/MaintenanceQuestionCreateManyInput.schema'

export const MaintenanceQuestionCreateManyAndReturnSchema = z.object({ select: MaintenanceQuestionSelectObjectSchema.optional(), data: z.union([ MaintenanceQuestionCreateManyInputObjectSchema, z.array(MaintenanceQuestionCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() }).strict()