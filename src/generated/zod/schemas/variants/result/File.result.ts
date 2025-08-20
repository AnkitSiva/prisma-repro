import { z } from 'zod';
import { FileTypeSchema } from '../../enums/FileType.schema';
// prettier-ignore
export const FileResultSchema = z.object({
    id: z.string(),
    filename: z.string(),
    originalName: z.string(),
    url: z.string(),
    type: FileTypeSchema,
    size: z.number().int().nullable(),
    createdAt: z.date(),
    equipment: z.unknown().nullable(),
    equipmentId: z.string().nullable(),
    maintenance: z.unknown().nullable(),
    maintenanceId: z.string().nullable()
}).strict();

export type FileResultType = z.infer<typeof FileResultSchema>;
