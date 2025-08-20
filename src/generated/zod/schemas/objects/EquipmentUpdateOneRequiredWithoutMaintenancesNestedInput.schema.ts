import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateWithoutMaintenancesInputObjectSchema } from './EquipmentCreateWithoutMaintenancesInput.schema';
import { EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema } from './EquipmentUncheckedCreateWithoutMaintenancesInput.schema';
import { EquipmentCreateOrConnectWithoutMaintenancesInputObjectSchema } from './EquipmentCreateOrConnectWithoutMaintenancesInput.schema';
import { EquipmentUpsertWithoutMaintenancesInputObjectSchema } from './EquipmentUpsertWithoutMaintenancesInput.schema';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema';
import { EquipmentUpdateToOneWithWhereWithoutMaintenancesInputObjectSchema } from './EquipmentUpdateToOneWithWhereWithoutMaintenancesInput.schema';
import { EquipmentUpdateWithoutMaintenancesInputObjectSchema } from './EquipmentUpdateWithoutMaintenancesInput.schema';
import { EquipmentUncheckedUpdateWithoutMaintenancesInputObjectSchema } from './EquipmentUncheckedUpdateWithoutMaintenancesInput.schema'

export const EquipmentUpdateOneRequiredWithoutMaintenancesNestedInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateOneRequiredWithoutMaintenancesNestedInput, Prisma.EquipmentUpdateOneRequiredWithoutMaintenancesNestedInput> = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutMaintenancesInputObjectSchema).optional(),
  upsert: z.lazy(() => EquipmentUpsertWithoutMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateToOneWithWhereWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenancesInputObjectSchema)]).optional()
}).strict();
export const EquipmentUpdateOneRequiredWithoutMaintenancesNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutMaintenancesInputObjectSchema).optional(),
  upsert: z.lazy(() => EquipmentUpsertWithoutMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateToOneWithWhereWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenancesInputObjectSchema)]).optional()
}).strict();
