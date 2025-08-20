import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateManyCreatedByInputObjectSchema } from './MaintenanceProtocolCreateManyCreatedByInput.schema'

export const MaintenanceProtocolCreateManyCreatedByInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateManyCreatedByInputEnvelope, Prisma.MaintenanceProtocolCreateManyCreatedByInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceProtocolCreateManyCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateManyCreatedByInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceProtocolCreateManyCreatedByInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceProtocolCreateManyCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateManyCreatedByInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
