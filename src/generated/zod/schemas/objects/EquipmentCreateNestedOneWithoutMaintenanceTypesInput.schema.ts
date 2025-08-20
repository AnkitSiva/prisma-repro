import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentCreateWithoutMaintenanceTypesInput.schema';
import { EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUncheckedCreateWithoutMaintenanceTypesInput.schema';
import { EquipmentCreateOrConnectWithoutMaintenanceTypesInputObjectSchema } from './EquipmentCreateOrConnectWithoutMaintenanceTypesInput.schema';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema'

export const EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema: z.ZodType<Prisma.EquipmentCreateNestedOneWithoutMaintenanceTypesInput, Prisma.EquipmentCreateNestedOneWithoutMaintenanceTypesInput> = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutMaintenanceTypesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional()
}).strict();
export const EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutMaintenanceTypesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional()
}).strict();
