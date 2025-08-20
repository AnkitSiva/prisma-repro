import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutTextAnswersInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema'

export const MaintenanceProtocolCreateNestedOneWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateNestedOneWithoutTextAnswersInput, Prisma.MaintenanceProtocolCreateNestedOneWithoutTextAnswersInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutTextAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolCreateNestedOneWithoutTextAnswersInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutTextAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional()
}).strict();
