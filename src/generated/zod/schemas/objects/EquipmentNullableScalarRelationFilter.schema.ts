import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema'

export const EquipmentNullableScalarRelationFilterObjectSchema: z.ZodType<Prisma.EquipmentNullableScalarRelationFilter, Prisma.EquipmentNullableScalarRelationFilter> = z.object({
  is: z.lazy(() => EquipmentWhereInputObjectSchema).nullish(),
  isNot: z.lazy(() => EquipmentWhereInputObjectSchema).nullish()
}).strict();
export const EquipmentNullableScalarRelationFilterObjectZodSchema = z.object({
  is: z.lazy(() => EquipmentWhereInputObjectSchema).nullish(),
  isNot: z.lazy(() => EquipmentWhereInputObjectSchema).nullish()
}).strict();
