import { z } from 'zod';

export const MaintenanceProtocolScalarFieldEnumSchema = z.enum(['id', 'revision', 'signatureUrl', 'signedAt', 'signedBy', 'completedAt', 'createdAt', 'updatedAt', 'maintenanceId', 'createdById'])