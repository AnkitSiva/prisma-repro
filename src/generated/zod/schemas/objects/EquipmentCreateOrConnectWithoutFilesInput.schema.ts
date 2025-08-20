import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema';
import { EquipmentCreateWithoutFilesInputObjectSchema } from './EquipmentCreateWithoutFilesInput.schema';
import { EquipmentUncheckedCreateWithoutFilesInputObjectSchema } from './EquipmentUncheckedCreateWithoutFilesInput.schema'

export const EquipmentCreateOrConnectWithoutFilesInputObjectSchema: z.ZodType<Prisma.EquipmentCreateOrConnectWithoutFilesInput, Prisma.EquipmentCreateOrConnectWithoutFilesInput> = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => EquipmentCreateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutFilesInputObjectSchema)])
}).strict();
export const EquipmentCreateOrConnectWithoutFilesInputObjectZodSchema = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => EquipmentCreateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutFilesInputObjectSchema)])
}).strict();
