import { z } from 'zod';

export const registerSchema = z.object({ name: z.string().trim().min(2).max(80), email: z.string().email().max(254), password: z.string().min(8).max(100) });
export const loginSchema = z.object({ email: z.string().email().max(254), password: z.string().min(8).max(100) });
export const mysteryInputSchema = z.object({ scenario: z.string().trim().min(30).max(1800), category: z.string().max(40).optional().or(z.literal('')), difficulty: z.enum(['easy', 'medium', 'hard']).optional(), suspectCount: z.coerce.number().int().min(3).max(6).optional(), theme: z.string().max(40).optional().or(z.literal('')) });
export const noteSchema = z.object({ content: z.string().max(5000) });
export const verdictSchema = z.object({ selectedSuspectId: z.string().min(1).max(80), reasoning: z.string().trim().min(20).max(2000) });
