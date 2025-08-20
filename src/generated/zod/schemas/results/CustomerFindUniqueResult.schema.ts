import { z } from 'zod';
export const CustomerFindUniqueResultSchema = z.nullable(z.object({
  id: z.string(),
  name: z.string(),
  address: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  contactPerson: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  company: z.unknown(),
  companyId: z.string(),
  equipment: z.array(z.unknown())
}));