import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentCreateWithoutMaintenanceTypesInput.schema';
import { EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUncheckedCreateWithoutMaintenanceTypesInput.schema';
import { EquipmentCreateOrConnectWithoutMaintenanceTypesInputObjectSchema } from './EquipmentCreateOrConnectWithoutMaintenanceTypesInput.schema';
import { EquipmentUpsertWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUpsertWithoutMaintenanceTypesInput.schema';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema';
import { EquipmentUpdateToOneWithWhereWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUpdateToOneWithWhereWithoutMaintenanceTypesInput.schema';
import { EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUpdateWithoutMaintenanceTypesInput.schema';
import { EquipmentUncheckedUpdateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUncheckedUpdateWithoutMaintenanceTypesInput.schema'

export const EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInput, Prisma.EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInput> = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutMaintenanceTypesInputObjectSchema).optional(),
  upsert: z.lazy(() => EquipmentUpsertWithoutMaintenanceTypesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateToOneWithWhereWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenanceTypesInputObjectSchema)]).optional()
}).strict();
export const EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutMaintenanceTypesInputObjectSchema).optional(),
  upsert: z.lazy(() => EquipmentUpsertWithoutMaintenanceTypesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateToOneWithWhereWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenanceTypesInputObjectSchema)]).optional()
}).strict();
