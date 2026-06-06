'use server';
/**
 * @fileOverview This file implements a Genkit flow that analyzes business performance data
 * and generates a natural language summary with key trends and actionable insights.
 *
 * - analyzeBusinessPerformance - A function that handles the business performance analysis process.
 * - AnalyzeBusinessPerformanceInput - The input type for the analyzeBusinessPerformance function.
 * - AnalyzeBusinessPerformanceOutput - The return type for the analyzeBusinessPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeBusinessPerformanceInputSchema = z.object({
  totalTickets: z.number().describe('Total number of tickets received.'),
  openTickets: z.number().describe('Number of tickets currently open.'),
  completedTickets: z.number().describe('Number of tickets completed.'),
  revenue: z.number().describe('Total revenue generated.'),
  pendingPayments: z.number().describe('Total amount of pending payments.'),
  technicianPerformance: z
    .array(
      z.object({
        name: z.string().describe('Name of the technician.'),
        completedTickets: z.number().describe('Number of tickets completed by the technician.'),
        averageResolutionTime: z
          .number()
          .describe('Average time (in hours) taken by the technician to resolve tickets.'),
        pendingTickets: z.number().describe('Number of tickets currently assigned to the technician.'),
      })
    )
    .describe('Array of individual technician performance metrics.'),
});
export type AnalyzeBusinessPerformanceInput = z.infer<typeof AnalyzeBusinessPerformanceInputSchema>;

const AnalyzeBusinessPerformanceOutputSchema = z.object({
  summary: z.string().describe('A natural language summary of the business performance.'),
});
export type AnalyzeBusinessPerformanceOutput = z.infer<typeof AnalyzeBusinessPerformanceOutputSchema>;

export async function analyzeBusinessPerformance(
  input: AnalyzeBusinessPerformanceInput
): Promise<AnalyzeBusinessPerformanceOutput> {
  return analyzeBusinessPerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'businessPerformanceReportAnalysisPrompt',
  input: {schema: AnalyzeBusinessPerformanceInputSchema},
  output: {schema: AnalyzeBusinessPerformanceOutputSchema},
  prompt: `You are a business analyst specialized in repair shop operations. Analyze the provided business performance data and generate a comprehensive natural language summary.
Your summary should highlight:
- Key trends in total tickets, open tickets, and completed tickets.
- Revenue performance and pending payments status.
- Individual technician productivity metrics (completed tickets, average resolution time, pending tickets), identifying top performers and areas for improvement.
- Overall areas for improvement and actionable insights to optimize business health and efficiency.

Business Performance Data:
Total Tickets: {{{totalTickets}}}
Open Tickets: {{{openTickets}}}
Completed Tickets: {{{completedTickets}}}
Revenue: $P{{{revenue}}}
Pending Payments: $P{{{pendingPayments}}}

Technician Performance:
{{#each technicianPerformance}}
- Technician: {{{name}}}, Completed Tickets: {{{completedTickets}}}, Avg. Resolution Time: {{{averageResolutionTime}}} hours, Pending Tickets: {{{pendingTickets}}}
{{/each}}
`,
});

const analyzeBusinessPerformanceFlow = ai.defineFlow(
  {
    name: 'analyzeBusinessPerformanceFlow',
    inputSchema: AnalyzeBusinessPerformanceInputSchema,
    outputSchema: AnalyzeBusinessPerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
