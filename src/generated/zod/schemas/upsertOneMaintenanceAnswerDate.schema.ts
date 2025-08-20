import { z } from 'zod';
import { MaintenanceAnswerDateSelectObjectSchema } from './objects/MaintenanceAnswerDateSelect.schema';
import { MaintenanceAnswerDateIncludeObjectSchema } from './objects/MaintenanceAnswerDateInclude.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateCreateInputObjectSchema } from './objects/MaintenanceAnswerDateCreateInput.schema';
import { MaintenanceAnswerDateUncheckedCreateInputObjectSchema } from './objects/MaintenanceAnswerDateUncheckedCreateInput.schema';
import { MaintenanceAnswerDateUpdateInputObjectSchema } from './objects/MaintenanceAnswerDateUpdateInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateInputObjectSchema } from './objects/MaintenanceAnswerDateUncheckedUpdateInput.schema'

export const MaintenanceAnswerDateUpsertSchema = z.object({ select: MaintenanceAnswerDateSelectObjectSchema.optional(), include: MaintenanceAnswerDateIncludeObjectSchema.optional(), where: MaintenanceAnswerDateWhereUniqueInputObjectSchema, create: z.union([ MaintenanceAnswerDateCreateInputObjectSchema, MaintenanceAnswerDateUncheckedCreateInputObjectSchema ]), update: z.union([ MaintenanceAnswerDateUpdateInputObjectSchema, MaintenanceAnswerDateUncheckedUpdateInputObjectSchema ])  })