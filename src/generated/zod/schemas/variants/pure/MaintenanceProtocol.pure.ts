import { z } from 'zod';
// prettier-ignore
export const MaintenanceProtocolModelSchema = z.object({
    id: z.string(),
    revision: z.number().int(),
    signatureUrl: z.string().nullable(),
    signedAt: z.date().nullable(),
    signedBy: z.string().nullable(),
    completedAt: z.date().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
    maintenance: z.unknown(),
    maintenanceId: z.string(),
    createdBy: z.unknown(),
    createdById: z.string(),
    booleanAnswers: z.array(z.unknown()),
    textAnswers: z.array(z.unknown()),
    dateAnswers: z.array(z.unknown())
}).strict();

export type MaintenanceProtocolModelType = z.infer<typeof MaintenanceProtocolModelSchema>;
