import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileCreateManyEquipmentInputObjectSchema } from './FileCreateManyEquipmentInput.schema'

export const FileCreateManyEquipmentInputEnvelopeObjectSchema: z.ZodType<Prisma.FileCreateManyEquipmentInputEnvelope, Prisma.FileCreateManyEquipmentInputEnvelope> = z.object({
  data: z.union([z.lazy(() => FileCreateManyEquipmentInputObjectSchema), z.lazy(() => FileCreateManyEquipmentInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const FileCreateManyEquipmentInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => FileCreateManyEquipmentInputObjectSchema), z.lazy(() => FileCreateManyEquipmentInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
