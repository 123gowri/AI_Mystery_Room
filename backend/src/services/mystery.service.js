import { z } from 'zod';
import { generateJson } from './gemini.service.js';
import Mystery from '../models/Mystery.js';
import { ApiError } from '../utils/apiResponse.js';

const generatedSchema = z.object({ title: z.string().min(4), caseDescription: z.string().min(40), incidentType: z.string().optional(), incidentLocation: z.string().min(2), objective: z.string().optional(), suspects: z.array(z.object({ suspectId: z.string(), name: z.string(), age: z.number().int().min(18).max(100), occupation: z.string(), biography: z.string(), relationship: z.string(), motive: z.string(), alibi: z.string(), personality: z.string(), suspicionLevel: z.string() })).min(3).max(6), evidence: z.array(z.object({ evidenceId: z.string(), title: z.string(), category: z.enum(['MESSAGES', 'CCTV REPORTS', 'PHOTOGRAPHS', 'WITNESS', 'DOCUMENTS', 'PHYSICAL']), description: z.string(), relatedSuspectIds: z.array(z.string()), discoveryLocation: z.string(), timestamp: z.string().optional(), authenticity: z.enum(['AUTHENTIC', 'MISLEADING', 'INCOMPLETE']), investigationRelevance: z.string() })).min(5), solution: z.object({ culpritId: z.string(), motive: z.string(), incidentExplanation: z.string(), actualTimeline: z.array(z.string()).min(2), evidenceReasoning: z.array(z.string()).min(2), redHerringExplanation: z.string(), evaluationGuide: z.string() }) });

const generationPrompt = (input) => `Create an original, logically solvable fictional detective mystery as JSON. Never write graphic violence. User scenario: ${input.scenario}\nPreferences: category=${input.category || 'General Mystery'}, difficulty=${input.difficulty || 'medium'}, suspect count=${input.suspectCount || 4}, theme=${input.theme || 'Modern'}.\nReturn exactly this JSON shape: {"title":"...","caseDescription":"...","incidentType":"...","incidentLocation":"...","objective":"...","suspects":[{"suspectId":"s1","name":"...","age":35,"occupation":"...","biography":"...","relationship":"...","motive":"...","alibi":"...","personality":"...","suspicionLevel":"LOW|MODERATE|ELEVATED"}],"evidence":[{"evidenceId":"e1","title":"...","category":"MESSAGES|CCTV REPORTS|PHOTOGRAPHS|WITNESS|DOCUMENTS|PHYSICAL","description":"...","relatedSuspectIds":["s1"],"discoveryLocation":"...","timestamp":"...","authenticity":"AUTHENTIC|MISLEADING|INCOMPLETE","investigationRelevance":"..."}],"solution":{"culpritId":"s1","motive":"...","incidentExplanation":"...","actualTimeline":["..."],"evidenceReasoning":["..."],"redHerringExplanation":"...","evaluationGuide":"..."}}. Exactly ${input.suspectCount || 4} suspects. Make exactly one canonical culprit. Produce at least five clues, two independently meaningful clues for culprit, one red herring, one contradiction, a consistent timeline, and a deducible answer. Use unique IDs; every evidence relatedSuspectIds entry and culpritId must exist. The caseDescription and evidence must never name or directly reveal the culprit as a conclusion. Evidence must support solving the mystery fairly. This is an investigation for the detective, so keep motives and alibis as statements rather than authoritative solution.`;
const describeGenerationError = (error) => error instanceof z.ZodError
  ? error.issues.map((issue) => `${issue.path.join('.') || 'case'}: ${issue.message}`).join('; ')
  : error.message;

export async function createMystery(userId, input) {
  let generated;
  let lastError;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const prompt = attempt === 0
        ? generationPrompt(input)
        : `${generationPrompt(input)}\n\nYour previous response was rejected: ${describeGenerationError(lastError)}. Correct these issues and return the complete case as valid JSON.`;
      generated = generatedSchema.parse(await generateJson(prompt));
      if (generated.suspects.length !== (input.suspectCount || 4)) throw new Error(`The case must contain exactly ${input.suspectCount || 4} suspects; it contains ${generated.suspects.length}.`);
      const ids = new Set(generated.suspects.map((s) => s.suspectId));
      if (ids.size !== generated.suspects.length) throw new Error('Suspect IDs must be unique.');
      if (!ids.has(generated.solution.culpritId)) throw new Error('The culpritId must match one of the suspect IDs.');
      if (generated.evidence.some((e) => e.relatedSuspectIds.some((id) => !ids.has(id)))) throw new Error('Every relatedSuspectIds entry must match an existing suspect ID.');
      break;
    } catch (error) {
      lastError = error;
      if (error.status && error.status !== 502) throw error;
      // Generation errors can be transient (for example, a truncated model response).
      if (attempt === 1) {
        console.error('Mystery generation failed validation:', error);
        throw new ApiError(502, 'The AI returned an incomplete or inconsistent case twice. Please try again; if it keeps happening, check the backend generation logs.', 'MYSTERY_GENERATION_FAILED');
      }
    }
  }
  const mystery = await Mystery.create({ userId, ...input, incidentType: generated.incidentType, title: generated.title, caseDescription: generated.caseDescription, incidentLocation: generated.incidentLocation, objective: generated.objective, suspects: generated.suspects, evidence: generated.evidence, solution: generated.solution });
  return serializeSafe(mystery);
}

export function serializeSafe(mystery) {
  const value = mystery.toObject ? mystery.toObject() : mystery;
  delete value.solution;
  return value;
}
