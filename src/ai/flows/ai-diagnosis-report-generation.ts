'use server';
/**
 * @fileOverview An AI agent that generates a professional diagnosis report for device repairs.
 *
 * - aiDiagnosisReportGeneration - A function that handles the AI diagnosis report generation process.
 * - AiDiagnosisReportGenerationInput - The input type for the aiDiagnosisReportGeneration function.
 * - AiDiagnosisReportGenerationOutput - The return type for the aiDiagnosisReportGeneration function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiDiagnosisReportGenerationInputSchema = z.object({
  deviceType: z.string().describe('The type of the device (e.g., Mobile, Laptop).'),
  deviceSymptoms: z.string().describe('A detailed description of the device symptoms reported by the customer.'),
  initialObservations: z
    .string()
    .describe('Technician\'s initial observations and notes after inspecting the device.'),
});
export type AiDiagnosisReportGenerationInput = z.infer<typeof AiDiagnosisReportGenerationInputSchema>;

const AiDiagnosisReportGenerationOutputSchema = z.object({
  diagnosisReport: z.string().describe('A professional diagnosis report for the device issue.'),
  probableCauses: z.array(z.string()).describe('A list of probable causes for the reported symptoms.'),
  recommendedParts: z.array(z.string()).describe('A list of recommended parts required for the repair.'),
});
export type AiDiagnosisReportGenerationOutput = z.infer<typeof AiDiagnosisReportGenerationOutputSchema>;

export async function aiDiagnosisReportGeneration(
  input: AiDiagnosisReportGenerationInput
): Promise<AiDiagnosisReportGenerationOutput> {
  return aiDiagnosisReportGenerationFlow(input);
}

const diagnosisReportPrompt = ai.definePrompt({
  name: 'aiDiagnosisReportGenerationPrompt',
  input: { schema: AiDiagnosisReportGenerationInputSchema },
  output: { schema: AiDiagnosisReportGenerationOutputSchema },
  prompt: `You are an expert device repair technician and diagnostician.

Your task is to analyze the provided device information, symptoms, and initial observations to generate a professional diagnosis report, list probable causes, and recommend necessary parts for repair.

Device Type: {{{deviceType}}}
Reported Symptoms: {{{deviceSymptoms}}}
Technician's Initial Observations: {{{initialObservations}}}

Based on the above information, provide a comprehensive diagnosis. The diagnosis should be clear, concise, and technical where appropriate. Follow the JSON output format exactly.
`,
});

const aiDiagnosisReportGenerationFlow = ai.defineFlow(
  {
    name: 'aiDiagnosisReportGenerationFlow',
    inputSchema: AiDiagnosisReportGenerationInputSchema,
    outputSchema: AiDiagnosisReportGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await diagnosisReportPrompt(input);
    return output!;
  }
);
