import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateManyCustomerInputObjectSchema } from './EquipmentCreateManyCustomerInput.schema'

export const EquipmentCreateManyCustomerInputEnvelopeObjectSchema: z.ZodType<Prisma.EquipmentCreateManyCustomerInputEnvelope, Prisma.EquipmentCreateManyCustomerInputEnvelope> = z.object({
  data: z.union([z.lazy(() => EquipmentCreateManyCustomerInputObjectSchema), z.lazy(() => EquipmentCreateManyCustomerInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const EquipmentCreateManyCustomerInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => EquipmentCreateManyCustomerInputObjectSchema), z.lazy(() => EquipmentCreateManyCustomerInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
