import { z } from 'zod';
import { MaintenanceQuestionSelectObjectSchema } from './objects/MaintenanceQuestionSelect.schema';
import { MaintenanceQuestionIncludeObjectSchema } from './objects/MaintenanceQuestionInclude.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './objects/MaintenanceQuestionWhereUniqueInput.schema'

export const MaintenanceQuestionFindUniqueOrThrowSchema = z.object({ select: MaintenanceQuestionSelectObjectSchema.optional(), include: MaintenanceQuestionIncludeObjectSchema.optional(), where: MaintenanceQuestionWhereUniqueInputObjectSchema })