import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileScalarWhereInputObjectSchema } from './FileScalarWhereInput.schema';
import { FileUpdateManyMutationInputObjectSchema } from './FileUpdateManyMutationInput.schema';
import { FileUncheckedUpdateManyWithoutEquipmentInputObjectSchema } from './FileUncheckedUpdateManyWithoutEquipmentInput.schema'

export const FileUpdateManyWithWhereWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.FileUpdateManyWithWhereWithoutEquipmentInput, Prisma.FileUpdateManyWithWhereWithoutEquipmentInput> = z.object({
  where: z.lazy(() => FileScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => FileUpdateManyMutationInputObjectSchema), z.lazy(() => FileUncheckedUpdateManyWithoutEquipmentInputObjectSchema)])
}).strict();
export const FileUpdateManyWithWhereWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => FileScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => FileUpdateManyMutationInputObjectSchema), z.lazy(() => FileUncheckedUpdateManyWithoutEquipmentInputObjectSchema)])
}).strict();
