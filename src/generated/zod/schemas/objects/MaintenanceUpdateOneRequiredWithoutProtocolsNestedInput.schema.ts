import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutProtocolsInputObjectSchema } from './MaintenanceCreateWithoutProtocolsInput.schema';
import { MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema } from './MaintenanceUncheckedCreateWithoutProtocolsInput.schema';
import { MaintenanceCreateOrConnectWithoutProtocolsInputObjectSchema } from './MaintenanceCreateOrConnectWithoutProtocolsInput.schema';
import { MaintenanceUpsertWithoutProtocolsInputObjectSchema } from './MaintenanceUpsertWithoutProtocolsInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateToOneWithWhereWithoutProtocolsInputObjectSchema } from './MaintenanceUpdateToOneWithWhereWithoutProtocolsInput.schema';
import { MaintenanceUpdateWithoutProtocolsInputObjectSchema } from './MaintenanceUpdateWithoutProtocolsInput.schema';
import { MaintenanceUncheckedUpdateWithoutProtocolsInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutProtocolsInput.schema'

export const MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateOneRequiredWithoutProtocolsNestedInput, Prisma.MaintenanceUpdateOneRequiredWithoutProtocolsNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutProtocolsInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceUpsertWithoutProtocolsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateToOneWithWhereWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUpdateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutProtocolsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceUpdateOneRequiredWithoutProtocolsNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutProtocolsInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceUpsertWithoutProtocolsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateToOneWithWhereWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUpdateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutProtocolsInputObjectSchema)]).optional()
}).strict();
