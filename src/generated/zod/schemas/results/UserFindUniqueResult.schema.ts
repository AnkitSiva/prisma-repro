import { z } from 'zod';
export const UserFindUniqueResultSchema = z.nullable(z.object({
  id: z.string(),
  name: z.string().optional(),
  email: z.string(),
  emailVerified: z.date().optional(),
  image: z.string().optional(),
  role: z.unknown(),
  accounts: z.array(z.unknown()),
  sessions: z.array(z.unknown()),
  company: z.unknown(),
  companyId: z.string(),
  assignedMaintenances: z.array(z.unknown()),
  createdProtocols: z.array(z.unknown()),
  maintenanceAuditLogs: z.array(z.unknown())
}));