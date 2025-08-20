import { z } from 'zod';

export const MaintenanceAnswerTextScalarFieldEnumSchema = z.enum(['id', 'value', 'createdAt', 'updatedAt', 'protocolId', 'questionId'])