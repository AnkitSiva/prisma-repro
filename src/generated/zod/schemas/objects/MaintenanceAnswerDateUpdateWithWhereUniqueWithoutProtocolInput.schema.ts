import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUpdateWithoutProtocolInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUncheckedUpdateWithoutProtocolInput.schema'

export const MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInput, Prisma.MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateWithoutProtocolInputObjectSchema)])
}).strict();
