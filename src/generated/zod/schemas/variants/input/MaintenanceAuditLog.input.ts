import { z } from 'zod';
// prettier-ignore
export const MaintenanceAuditLogInputSchema = z.object({
    action: z.string(),
    oldValue: z.string().optional().nullable(),
    newValue: z.string().optional().nullable(),
    description: z.string().optional().nullable(),
    maintenance: z.unknown(),
    maintenanceId: z.string(),
    user: z.unknown(),
    userId: z.string()
}).strict();

export type MaintenanceAuditLogInputType = z.infer<typeof MaintenanceAuditLogInputSchema>;
