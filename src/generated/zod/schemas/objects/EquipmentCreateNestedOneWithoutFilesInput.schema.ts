import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateWithoutFilesInputObjectSchema } from './EquipmentCreateWithoutFilesInput.schema';
import { EquipmentUncheckedCreateWithoutFilesInputObjectSchema } from './EquipmentUncheckedCreateWithoutFilesInput.schema';
import { EquipmentCreateOrConnectWithoutFilesInputObjectSchema } from './EquipmentCreateOrConnectWithoutFilesInput.schema';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema'

export const EquipmentCreateNestedOneWithoutFilesInputObjectSchema: z.ZodType<Prisma.EquipmentCreateNestedOneWithoutFilesInput, Prisma.EquipmentCreateNestedOneWithoutFilesInput> = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutFilesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutFilesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional()
}).strict();
export const EquipmentCreateNestedOneWithoutFilesInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutFilesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutFilesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional()
}).strict();
