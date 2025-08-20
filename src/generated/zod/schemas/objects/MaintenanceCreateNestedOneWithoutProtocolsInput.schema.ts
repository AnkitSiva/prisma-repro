import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutProtocolsInputObjectSchema } from './MaintenanceCreateWithoutProtocolsInput.schema';
import { MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema } from './MaintenanceUncheckedCreateWithoutProtocolsInput.schema';
import { MaintenanceCreateOrConnectWithoutProtocolsInputObjectSchema } from './MaintenanceCreateOrConnectWithoutProtocolsInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema'

export const MaintenanceCreateNestedOneWithoutProtocolsInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateNestedOneWithoutProtocolsInput, Prisma.MaintenanceCreateNestedOneWithoutProtocolsInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutProtocolsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceCreateNestedOneWithoutProtocolsInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutProtocolsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutProtocolsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutProtocolsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional()
}).strict();
