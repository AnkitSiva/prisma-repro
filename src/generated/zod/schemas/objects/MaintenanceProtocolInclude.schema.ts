import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceArgsObjectSchema } from './MaintenanceArgs.schema';
import { UserArgsObjectSchema } from './UserArgs.schema';
import { MaintenanceAnswerBooleanFindManySchema } from '../findManyMaintenanceAnswerBoolean.schema';
import { MaintenanceAnswerTextFindManySchema } from '../findManyMaintenanceAnswerText.schema';
import { MaintenanceAnswerDateFindManySchema } from '../findManyMaintenanceAnswerDate.schema';
import { MaintenanceProtocolCountOutputTypeArgsObjectSchema } from './MaintenanceProtocolCountOutputTypeArgs.schema'

export const MaintenanceProtocolIncludeObjectSchema: z.ZodType<Prisma.MaintenanceProtocolInclude, Prisma.MaintenanceProtocolInclude> = z.object({
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  createdBy: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  booleanAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerBooleanFindManySchema)]).optional(),
  textAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerTextFindManySchema)]).optional(),
  dateAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerDateFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceProtocolIncludeObjectZodSchema = z.object({
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  createdBy: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  booleanAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerBooleanFindManySchema)]).optional(),
  textAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerTextFindManySchema)]).optional(),
  dateAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerDateFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
