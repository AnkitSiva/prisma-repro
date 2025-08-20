import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema'

export const MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInput, Prisma.MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).optional()
}).strict();
