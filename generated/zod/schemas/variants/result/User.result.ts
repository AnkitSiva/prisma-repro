import { z } from 'zod';
// prettier-ignore
export const UserResultSchema = z.object({
    id: z.number().int(),
    email: z.string(),
    name: z.string().nullable(),
    posts: z.array(z.unknown())
}).strict();

export type UserResultType = z.infer<typeof UserResultSchema>;
