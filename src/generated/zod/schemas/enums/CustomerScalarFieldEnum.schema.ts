import { z } from 'zod';

export const CustomerScalarFieldEnumSchema = z.enum(['id', 'name', 'address', 'email', 'phone', 'contactPerson', 'createdAt', 'updatedAt', 'companyId'])