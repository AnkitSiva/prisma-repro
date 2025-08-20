import { z } from 'zod';
import { MaintenanceQuestionSelectObjectSchema } from './objects/MaintenanceQuestionSelect.schema';
import { MaintenanceQuestionIncludeObjectSchema } from './objects/MaintenanceQuestionInclude.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './objects/MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionCreateInputObjectSchema } from './objects/MaintenanceQuestionCreateInput.schema';
import { MaintenanceQuestionUncheckedCreateInputObjectSchema } from './objects/MaintenanceQuestionUncheckedCreateInput.schema';
import { MaintenanceQuestionUpdateInputObjectSchema } from './objects/MaintenanceQuestionUpdateInput.schema';
import { MaintenanceQuestionUncheckedUpdateInputObjectSchema } from './objects/MaintenanceQuestionUncheckedUpdateInput.schema'

export const MaintenanceQuestionUpsertSchema = z.object({ select: MaintenanceQuestionSelectObjectSchema.optional(), include: MaintenanceQuestionIncludeObjectSchema.optional(), where: MaintenanceQuestionWhereUniqueInputObjectSchema, create: z.union([ MaintenanceQuestionCreateInputObjectSchema, MaintenanceQuestionUncheckedCreateInputObjectSchema ]), update: z.union([ MaintenanceQuestionUpdateInputObjectSchema, MaintenanceQuestionUncheckedUpdateInputObjectSchema ])  })