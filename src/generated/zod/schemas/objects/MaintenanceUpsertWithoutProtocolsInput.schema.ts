import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceUpdateWithoutProtocolsInputObjectSchema } from './MaintenanceUpdateWithoutProtocolsInput.schema';
import { MaintenanceUncheckedUpdateWithoutProtocolsInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutProtocolsInput.schema';
import { MaintenanceCreateWithoutProtocolsInputObjectSchema } from './MaintenanceCreateWithoutProtocolsInput.schema';
import { MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema } from './MaintenanceUncheckedCreateWithoutProtocolsInput.schema';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema'

export const MaintenanceUpsertWithoutProtocolsInputObjectSchema: z.ZodType<Prisma.MaintenanceUpsertWithoutProtocolsInput, Prisma.MaintenanceUpsertWithoutProtocolsInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutProtocolsInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema)]),
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceUpsertWithoutProtocolsInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutProtocolsInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema)]),
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
