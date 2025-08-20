import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUpdateWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUncheckedUpdateWithoutProtocolInput.schema'

export const MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInput, Prisma.MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateWithoutProtocolInputObjectSchema)])
}).strict();
