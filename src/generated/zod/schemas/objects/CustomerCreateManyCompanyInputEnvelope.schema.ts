import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCreateManyCompanyInputObjectSchema } from './CustomerCreateManyCompanyInput.schema'

export const CustomerCreateManyCompanyInputEnvelopeObjectSchema: z.ZodType<Prisma.CustomerCreateManyCompanyInputEnvelope, Prisma.CustomerCreateManyCompanyInputEnvelope> = z.object({
  data: z.union([z.lazy(() => CustomerCreateManyCompanyInputObjectSchema), z.lazy(() => CustomerCreateManyCompanyInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const CustomerCreateManyCompanyInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => CustomerCreateManyCompanyInputObjectSchema), z.lazy(() => CustomerCreateManyCompanyInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
