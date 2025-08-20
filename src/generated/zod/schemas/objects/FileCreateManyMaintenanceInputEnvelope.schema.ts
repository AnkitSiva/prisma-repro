import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileCreateManyMaintenanceInputObjectSchema } from './FileCreateManyMaintenanceInput.schema'

export const FileCreateManyMaintenanceInputEnvelopeObjectSchema: z.ZodType<Prisma.FileCreateManyMaintenanceInputEnvelope, Prisma.FileCreateManyMaintenanceInputEnvelope> = z.object({
  data: z.union([z.lazy(() => FileCreateManyMaintenanceInputObjectSchema), z.lazy(() => FileCreateManyMaintenanceInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const FileCreateManyMaintenanceInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => FileCreateManyMaintenanceInputObjectSchema), z.lazy(() => FileCreateManyMaintenanceInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
