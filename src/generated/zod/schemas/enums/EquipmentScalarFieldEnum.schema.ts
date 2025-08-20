import { z } from 'zod';

export const EquipmentScalarFieldEnumSchema = z.enum(['id', 'name', 'description', 'mainPhotoUrl', 'createdAt', 'updatedAt', 'customerId'])