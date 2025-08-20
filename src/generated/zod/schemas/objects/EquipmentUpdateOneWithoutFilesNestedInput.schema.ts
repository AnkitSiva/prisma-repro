import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateWithoutFilesInputObjectSchema } from './EquipmentCreateWithoutFilesInput.schema';
import { EquipmentUncheckedCreateWithoutFilesInputObjectSchema } from './EquipmentUncheckedCreateWithoutFilesInput.schema';
import { EquipmentCreateOrConnectWithoutFilesInputObjectSchema } from './EquipmentCreateOrConnectWithoutFilesInput.schema';
import { EquipmentUpsertWithoutFilesInputObjectSchema } from './EquipmentUpsertWithoutFilesInput.schema';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema';
import { EquipmentUpdateToOneWithWhereWithoutFilesInputObjectSchema } from './EquipmentUpdateToOneWithWhereWithoutFilesInput.schema';
import { EquipmentUpdateWithoutFilesInputObjectSchema } from './EquipmentUpdateWithoutFilesInput.schema';
import { EquipmentUncheckedUpdateWithoutFilesInputObjectSchema } from './EquipmentUncheckedUpdateWithoutFilesInput.schema'

export const EquipmentUpdateOneWithoutFilesNestedInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateOneWithoutFilesNestedInput, Prisma.EquipmentUpdateOneWithoutFilesNestedInput> = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutFilesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutFilesInputObjectSchema).optional(),
  upsert: z.lazy(() => EquipmentUpsertWithoutFilesInputObjectSchema).optional(),
  disconnect: z.union([z.boolean(), z.lazy(() => EquipmentWhereInputObjectSchema)]).optional(),
  delete: z.union([z.boolean(), z.lazy(() => EquipmentWhereInputObjectSchema)]).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateToOneWithWhereWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUpdateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutFilesInputObjectSchema)]).optional()
}).strict();
export const EquipmentUpdateOneWithoutFilesNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutFilesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutFilesInputObjectSchema).optional(),
  upsert: z.lazy(() => EquipmentUpsertWithoutFilesInputObjectSchema).optional(),
  disconnect: z.union([z.boolean(), z.lazy(() => EquipmentWhereInputObjectSchema)]).optional(),
  delete: z.union([z.boolean(), z.lazy(() => EquipmentWhereInputObjectSchema)]).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateToOneWithWhereWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUpdateWithoutFilesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutFilesInputObjectSchema)]).optional()
}).strict();
