import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateManyCompanyInputObjectSchema } from './UserCreateManyCompanyInput.schema'

export const UserCreateManyCompanyInputEnvelopeObjectSchema: z.ZodType<Prisma.UserCreateManyCompanyInputEnvelope, Prisma.UserCreateManyCompanyInputEnvelope> = z.object({
  data: z.union([z.lazy(() => UserCreateManyCompanyInputObjectSchema), z.lazy(() => UserCreateManyCompanyInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const UserCreateManyCompanyInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => UserCreateManyCompanyInputObjectSchema), z.lazy(() => UserCreateManyCompanyInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
