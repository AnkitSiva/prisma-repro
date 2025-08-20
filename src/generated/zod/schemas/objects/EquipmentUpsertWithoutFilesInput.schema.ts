import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentUpdateWithoutFilesInputObjectSchema } from './EquipmentUpdateWithoutFilesInput.schema';
import { EquipmentUncheckedUpdateWithoutFilesInputObjectSchema } from './EquipmentUncheckedUpdateWithoutFilesInput.schema';
import { EquipmentCreateWithoutFilesInputObjectSchema } from './EquipmentCreateWithoutFilesInput.schema';
import { EquipmentUncheckedCreateWithoutFilesInputObjectSchema } from './EquipmentUncheckedCreateWithoutFilesInput.schema';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema'

export const EquipmentUpsertWithoutFilesInputObjectSchema: z.ZodType<Prisma.EquipmentUpsertWithoutFilesInput, Prisma.EquipmentUpsertWithoutFilesInput> = z.object({
  update: z.union([z.lazy(() => EquipmentUpdateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutFilesInputObjectSchema)]),
  create: z.union([z.lazy(() => EquipmentCreateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutFilesInputObjectSchema)]),
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional()
}).strict();
export const EquipmentUpsertWithoutFilesInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => EquipmentUpdateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutFilesInputObjectSchema)]),
  create: z.union([z.lazy(() => EquipmentCreateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutFilesInputObjectSchema)]),
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional()
}).strict();
