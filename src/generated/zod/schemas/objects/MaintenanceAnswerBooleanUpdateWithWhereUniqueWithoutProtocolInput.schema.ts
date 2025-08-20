import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUpdateWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedUpdateWithoutProtocolInput.schema'

export const MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInput, Prisma.MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateWithoutProtocolInputObjectSchema)])
}).strict();
