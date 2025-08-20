import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentScalarWhereInputObjectSchema } from './EquipmentScalarWhereInput.schema';
import { EquipmentUpdateManyMutationInputObjectSchema } from './EquipmentUpdateManyMutationInput.schema';
import { EquipmentUncheckedUpdateManyWithoutCustomerInputObjectSchema } from './EquipmentUncheckedUpdateManyWithoutCustomerInput.schema'

export const EquipmentUpdateManyWithWhereWithoutCustomerInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateManyWithWhereWithoutCustomerInput, Prisma.EquipmentUpdateManyWithWhereWithoutCustomerInput> = z.object({
  where: z.lazy(() => EquipmentScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => EquipmentUpdateManyMutationInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateManyWithoutCustomerInputObjectSchema)])
}).strict();
export const EquipmentUpdateManyWithWhereWithoutCustomerInputObjectZodSchema = z.object({
  where: z.lazy(() => EquipmentScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => EquipmentUpdateManyMutationInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateManyWithoutCustomerInputObjectSchema)])
}).strict();
