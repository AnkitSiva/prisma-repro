import { z } from 'zod';
export const CompanyFindFirstResultSchema = z.nullable(z.object({
  id: z.string(),
  name: z.string(),
  address: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  users: z.array(z.unknown()),
  customers: z.array(z.unknown())
}));