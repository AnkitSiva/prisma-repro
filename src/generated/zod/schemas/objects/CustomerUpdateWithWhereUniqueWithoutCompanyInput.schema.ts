import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema';
import { CustomerUpdateWithoutCompanyInputObjectSchema } from './CustomerUpdateWithoutCompanyInput.schema';
import { CustomerUncheckedUpdateWithoutCompanyInputObjectSchema } from './CustomerUncheckedUpdateWithoutCompanyInput.schema'

export const CustomerUpdateWithWhereUniqueWithoutCompanyInputObjectSchema: z.ZodType<Prisma.CustomerUpdateWithWhereUniqueWithoutCompanyInput, Prisma.CustomerUpdateWithWhereUniqueWithoutCompanyInput> = z.object({
  where: z.lazy(() => CustomerWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => CustomerUpdateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutCompanyInputObjectSchema)])
}).strict();
export const CustomerUpdateWithWhereUniqueWithoutCompanyInputObjectZodSchema = z.object({
  where: z.lazy(() => CustomerWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => CustomerUpdateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutCompanyInputObjectSchema)])
}).strict();
