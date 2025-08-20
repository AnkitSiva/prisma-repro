import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateManyAssignedToInputObjectSchema } from './MaintenanceCreateManyAssignedToInput.schema'

export const MaintenanceCreateManyAssignedToInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceCreateManyAssignedToInputEnvelope, Prisma.MaintenanceCreateManyAssignedToInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceCreateManyAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateManyAssignedToInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceCreateManyAssignedToInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceCreateManyAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateManyAssignedToInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
