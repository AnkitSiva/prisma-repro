import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const CustomerMinAggregateInputObjectSchema: z.ZodType<Prisma.CustomerMinAggregateInputType, Prisma.CustomerMinAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  address: z.literal(true).optional(),
  email: z.literal(true).optional(),
  phone: z.literal(true).optional(),
  contactPerson: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  companyId: z.literal(true).optional()
}).strict();
export const CustomerMinAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  address: z.literal(true).optional(),
  email: z.literal(true).optional(),
  phone: z.literal(true).optional(),
  contactPerson: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  companyId: z.literal(true).optional()
}).strict();
