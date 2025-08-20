import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema';
import { EquipmentUpdateWithoutFilesInputObjectSchema } from './EquipmentUpdateWithoutFilesInput.schema';
import { EquipmentUncheckedUpdateWithoutFilesInputObjectSchema } from './EquipmentUncheckedUpdateWithoutFilesInput.schema'

export const EquipmentUpdateToOneWithWhereWithoutFilesInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateToOneWithWhereWithoutFilesInput, Prisma.EquipmentUpdateToOneWithWhereWithoutFilesInput> = z.object({
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => EquipmentUpdateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutFilesInputObjectSchema)])
}).strict();
export const EquipmentUpdateToOneWithWhereWithoutFilesInputObjectZodSchema = z.object({
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => EquipmentUpdateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutFilesInputObjectSchema)])
}).strict();
