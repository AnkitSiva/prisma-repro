import { z } from 'zod';

export const CompanyScalarFieldEnumSchema = z.enum(['id', 'name', 'address', 'email', 'phone', 'createdAt', 'updatedAt'])