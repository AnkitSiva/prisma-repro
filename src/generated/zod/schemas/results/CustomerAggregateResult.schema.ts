import { z } from 'zod';
export const CustomerAggregateResultSchema = z.object({  _count: z.object({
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
  }).nullable().optional()});