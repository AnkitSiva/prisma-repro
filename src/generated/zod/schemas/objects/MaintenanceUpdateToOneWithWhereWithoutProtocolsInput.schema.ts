import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema';
import { MaintenanceUpdateWithoutProtocolsInputObjectSchema } from './MaintenanceUpdateWithoutProtocolsInput.schema';
import { MaintenanceUncheckedUpdateWithoutProtocolsInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutProtocolsInput.schema'

export const MaintenanceUpdateToOneWithWhereWithoutProtocolsInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateToOneWithWhereWithoutProtocolsInput, Prisma.MaintenanceUpdateToOneWithWhereWithoutProtocolsInput> = z.object({
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutProtocolsInputObjectSchema)])
}).strict();
export const MaintenanceUpdateToOneWithWhereWithoutProtocolsInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutProtocolsInputObjectSchema)])
}).strict();
