import { z } from 'zod';
import { FileTypeSchema } from '../../enums/FileType.schema';
// prettier-ignore
export const FileInputSchema = z.object({
    filename: z.string(),
    originalName: z.string(),
    url: z.string(),
    type: FileTypeSchema,
    size: z.number().int().optional().nullable(),
    equipment: z.unknown().optional().nullable(),
    equipmentId: z.string().optional().nullable(),
    maintenance: z.unknown().optional().nullable(),
    maintenanceId: z.string().optional().nullable()
}).strict();

export type FileInputType = z.infer<typeof FileInputSchema>;
