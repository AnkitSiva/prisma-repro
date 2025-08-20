import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceArgsObjectSchema } from './MaintenanceArgs.schema';
import { UserArgsObjectSchema } from './UserArgs.schema';
import { MaintenanceAnswerBooleanFindManySchema } from '../findManyMaintenanceAnswerBoolean.schema';
import { MaintenanceAnswerTextFindManySchema } from '../findManyMaintenanceAnswerText.schema';
import { MaintenanceAnswerDateFindManySchema } from '../findManyMaintenanceAnswerDate.schema';
import { MaintenanceProtocolCountOutputTypeArgsObjectSchema } from './MaintenanceProtocolCountOutputTypeArgs.schema'

export const MaintenanceProtocolSelectObjectSchema: z.ZodType<Prisma.MaintenanceProtocolSelect, Prisma.MaintenanceProtocolSelect> = z.object({
  id: z.boolean().optional(),
  revision: z.boolean().optional(),
  signatureUrl: z.boolean().optional(),
  signedAt: z.boolean().optional(),
  signedBy: z.boolean().optional(),
  completedAt: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  maintenanceId: z.boolean().optional(),
  createdBy: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  createdById: z.boolean().optional(),
  booleanAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerBooleanFindManySchema)]).optional(),
  textAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerTextFindManySchema)]).optional(),
  dateAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerDateFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceProtocolSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  revision: z.boolean().optional(),
  signatureUrl: z.boolean().optional(),
  signedAt: z.boolean().optional(),
  signedBy: z.boolean().optional(),
  completedAt: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  maintenanceId: z.boolean().optional(),
  createdBy: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  createdById: z.boolean().optional(),
  booleanAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerBooleanFindManySchema)]).optional(),
  textAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerTextFindManySchema)]).optional(),
  dateAnswers: z.union([z.boolean(), z.lazy(() => MaintenanceAnswerDateFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
