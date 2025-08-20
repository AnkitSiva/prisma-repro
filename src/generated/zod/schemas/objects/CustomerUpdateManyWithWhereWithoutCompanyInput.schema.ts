import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerScalarWhereInputObjectSchema } from './CustomerScalarWhereInput.schema';
import { CustomerUpdateManyMutationInputObjectSchema } from './CustomerUpdateManyMutationInput.schema';
import { CustomerUncheckedUpdateManyWithoutCompanyInputObjectSchema } from './CustomerUncheckedUpdateManyWithoutCompanyInput.schema'

export const CustomerUpdateManyWithWhereWithoutCompanyInputObjectSchema: z.ZodType<Prisma.CustomerUpdateManyWithWhereWithoutCompanyInput, Prisma.CustomerUpdateManyWithWhereWithoutCompanyInput> = z.object({
  where: z.lazy(() => CustomerScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => CustomerUpdateManyMutationInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateManyWithoutCompanyInputObjectSchema)])
}).strict();
export const CustomerUpdateManyWithWhereWithoutCompanyInputObjectZodSchema = z.object({
  where: z.lazy(() => CustomerScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => CustomerUpdateManyMutationInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateManyWithoutCompanyInputObjectSchema)])
}).strict();
