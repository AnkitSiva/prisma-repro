import { z } from 'zod';
export const CustomerGroupByResultSchema = z.array(z.object({
  id: z.string(),
  name: z.string(),
  address: z.string(),
  email: z.string(),
  phone: z.string(),
  contactPerson: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  companyId: z.string(),
  _count: z.object({
    id: z.number(),
    name: z.number(),
    address: z.number(),
    email: z.number(),
    phone: z.number(),
    contactPerson: z.number(),
    createdAt: z.number(),
    updatedAt: z.number(),
    company: z.number(),
    companyId: z.number(),
    equipment: z.number()
  }).optional(),
  _min: z.object({
    id: z.string().nullable(),
    name: z.string().nullable(),
    address: z.string().nullable(),
    email: z.string().nullable(),
    phone: z.string().nullable(),
    contactPerson: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    companyId: z.string().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.string().nullable(),
    name: z.string().nullable(),
    address: z.string().nullable(),
    email: z.string().nullable(),
    phone: z.string().nullable(),
    contactPerson: z.string().nullable(),
    createdAt: z.date().nullable(),
    updatedAt: z.date().nullable(),
    companyId: z.string().nullable()
  }).nullable().optional()
}));