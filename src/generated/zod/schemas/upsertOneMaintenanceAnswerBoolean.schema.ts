import { z } from 'zod';
import { MaintenanceAnswerBooleanSelectObjectSchema } from './objects/MaintenanceAnswerBooleanSelect.schema';
import { MaintenanceAnswerBooleanIncludeObjectSchema } from './objects/MaintenanceAnswerBooleanInclude.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanCreateInputObjectSchema } from './objects/MaintenanceAnswerBooleanCreateInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateInputObjectSchema } from './objects/MaintenanceAnswerBooleanUncheckedCreateInput.schema';
import { MaintenanceAnswerBooleanUpdateInputObjectSchema } from './objects/MaintenanceAnswerBooleanUpdateInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateInputObjectSchema } from './objects/MaintenanceAnswerBooleanUncheckedUpdateInput.schema'

export const MaintenanceAnswerBooleanUpsertSchema = z.object({ select: MaintenanceAnswerBooleanSelectObjectSchema.optional(), include: MaintenanceAnswerBooleanIncludeObjectSchema.optional(), where: MaintenanceAnswerBooleanWhereUniqueInputObjectSchema, create: z.union([ MaintenanceAnswerBooleanCreateInputObjectSchema, MaintenanceAnswerBooleanUncheckedCreateInputObjectSchema ]), update: z.union([ MaintenanceAnswerBooleanUpdateInputObjectSchema, MaintenanceAnswerBooleanUncheckedUpdateInputObjectSchema ])  })