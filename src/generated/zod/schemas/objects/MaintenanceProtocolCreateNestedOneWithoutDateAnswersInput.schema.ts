import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutDateAnswersInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema'

export const MaintenanceProtocolCreateNestedOneWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateNestedOneWithoutDateAnswersInput, Prisma.MaintenanceProtocolCreateNestedOneWithoutDateAnswersInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutDateAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolCreateNestedOneWithoutDateAnswersInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutDateAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional()
}).strict();
