import { z } from 'zod';
import { MaintenanceAnswerTextSelectObjectSchema } from './objects/MaintenanceAnswerTextSelect.schema';
import { MaintenanceAnswerTextIncludeObjectSchema } from './objects/MaintenanceAnswerTextInclude.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextCreateInputObjectSchema } from './objects/MaintenanceAnswerTextCreateInput.schema';
import { MaintenanceAnswerTextUncheckedCreateInputObjectSchema } from './objects/MaintenanceAnswerTextUncheckedCreateInput.schema';
import { MaintenanceAnswerTextUpdateInputObjectSchema } from './objects/MaintenanceAnswerTextUpdateInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateInputObjectSchema } from './objects/MaintenanceAnswerTextUncheckedUpdateInput.schema'

export const MaintenanceAnswerTextUpsertSchema = z.object({ select: MaintenanceAnswerTextSelectObjectSchema.optional(), include: MaintenanceAnswerTextIncludeObjectSchema.optional(), where: MaintenanceAnswerTextWhereUniqueInputObjectSchema, create: z.union([ MaintenanceAnswerTextCreateInputObjectSchema, MaintenanceAnswerTextUncheckedCreateInputObjectSchema ]), update: z.union([ MaintenanceAnswerTextUpdateInputObjectSchema, MaintenanceAnswerTextUncheckedUpdateInputObjectSchema ])  })