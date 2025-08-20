import { z } from 'zod';
// prettier-ignore
export const MaintenanceProtocolInputSchema = z.object({
    revision: z.number().int(),
    signatureUrl: z.string().optional().nullable(),
    signedAt: z.date().optional().nullable(),
    signedBy: z.string().optional().nullable(),
    completedAt: z.date().optional().nullable(),
    maintenance: z.unknown(),
    maintenanceId: z.string(),
    createdBy: z.unknown(),
    createdById: z.string(),
    booleanAnswers: z.array(z.unknown()),
    textAnswers: z.array(z.unknown()),
    dateAnswers: z.array(z.unknown())
}).strict();

export type MaintenanceProtocolInputType = z.infer<typeof MaintenanceProtocolInputSchema>;
