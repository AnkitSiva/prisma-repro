import { z } from 'zod';
import { UserRoleSchema } from '../../enums/UserRole.schema';
// prettier-ignore
export const UserInputSchema = z.object({
    name: z.string().optional().nullable(),
    email: z.string(),
    emailVerified: z.date().optional().nullable(),
    image: z.string().optional().nullable(),
    role: UserRoleSchema,
    accounts: z.array(z.unknown()),
    sessions: z.array(z.unknown()),
    company: z.unknown(),
    companyId: z.string(),
    assignedMaintenances: z.array(z.unknown()),
    createdProtocols: z.array(z.unknown()),
    maintenanceAuditLogs: z.array(z.unknown())
}).strict();

export type UserInputType = z.infer<typeof UserInputSchema>;
