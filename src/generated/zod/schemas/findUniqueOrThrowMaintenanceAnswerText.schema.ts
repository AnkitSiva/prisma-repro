import { z } from 'zod';
import { MaintenanceAnswerTextSelectObjectSchema } from './objects/MaintenanceAnswerTextSelect.schema';
import { MaintenanceAnswerTextIncludeObjectSchema } from './objects/MaintenanceAnswerTextInclude.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerTextWhereUniqueInput.schema'

export const MaintenanceAnswerTextFindUniqueOrThrowSchema = z.object({ select: MaintenanceAnswerTextSelectObjectSchema.optional(), include: MaintenanceAnswerTextIncludeObjectSchema.optional(), where: MaintenanceAnswerTextWhereUniqueInputObjectSchema })