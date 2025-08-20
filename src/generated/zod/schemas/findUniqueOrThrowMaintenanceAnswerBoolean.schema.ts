import { z } from 'zod';
import { MaintenanceAnswerBooleanSelectObjectSchema } from './objects/MaintenanceAnswerBooleanSelect.schema';
import { MaintenanceAnswerBooleanIncludeObjectSchema } from './objects/MaintenanceAnswerBooleanInclude.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereUniqueInput.schema'

export const MaintenanceAnswerBooleanFindUniqueOrThrowSchema = z.object({ select: MaintenanceAnswerBooleanSelectObjectSchema.optional(), include: MaintenanceAnswerBooleanIncludeObjectSchema.optional(), where: MaintenanceAnswerBooleanWhereUniqueInputObjectSchema })