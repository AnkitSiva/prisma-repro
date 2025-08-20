import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceCreateWithoutProtocolsInputObjectSchema } from './MaintenanceCreateWithoutProtocolsInput.schema';
import { MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema } from './MaintenanceUncheckedCreateWithoutProtocolsInput.schema'

export const MaintenanceCreateOrConnectWithoutProtocolsInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateOrConnectWithoutProtocolsInput, Prisma.MaintenanceCreateOrConnectWithoutProtocolsInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema)])
}).strict();
export const MaintenanceCreateOrConnectWithoutProtocolsInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema)])
}).strict();
