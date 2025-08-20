import { z } from 'zod';
import { MaintenanceAnswerDateSelectObjectSchema } from './objects/MaintenanceAnswerDateSelect.schema';
import { MaintenanceAnswerDateIncludeObjectSchema } from './objects/MaintenanceAnswerDateInclude.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerDateWhereUniqueInput.schema'

export const MaintenanceAnswerDateFindUniqueOrThrowSchema = z.object({ select: MaintenanceAnswerDateSelectObjectSchema.optional(), include: MaintenanceAnswerDateIncludeObjectSchema.optional(), where: MaintenanceAnswerDateWhereUniqueInputObjectSchema })