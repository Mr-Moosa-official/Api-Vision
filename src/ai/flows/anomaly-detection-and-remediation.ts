'use server';
/**
 * @fileOverview Anomaly detection and remediation flow for API traffic.
 *
 * - detectAnomaliesAndSuggestRemediation - A function that detects anomalies in API traffic and suggests remediations.
 * - AnomalyDetectionInput - The input type for the detectAnomaliesAndSuggestRemediation function.
 * - AnomalyRemediationOutput - The return type for the detectAnomaliesAndSuggestRemediation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyDetectionInputSchema = z.object({
  apiTrafficData: z.string().describe('API traffic data in JSON format, including metrics like request rate, latency, and error rates.'),
});
export type AnomalyDetectionInput = z.infer<typeof AnomalyDetectionInputSchema>;

const AnomalyRemediationOutputSchema = z.object({
  anomalyDetected: z.boolean().describe('Whether an anomaly was detected in the API traffic data.'),
  anomalyDescription: z.string().describe('A description of the detected anomaly, if any.'),
  suggestedRemediation: z.string().describe('Suggested steps to remediate the detected anomaly, if any.'),
});
export type AnomalyRemediationOutput = z.infer<typeof AnomalyRemediationOutputSchema>;

export async function detectAnomaliesAndSuggestRemediation(
  input: AnomalyDetectionInput
): Promise<AnomalyRemediationOutput> {
  return anomalyDetectionAndRemediationFlow(input);
}

const anomalyDetectionPrompt = ai.definePrompt({
  name: 'anomalyDetectionPrompt',
  input: {schema: AnomalyDetectionInputSchema},
  output: {schema: AnomalyRemediationOutputSchema},
  prompt: `You are an expert in API traffic analysis and anomaly detection.
  Given the following API traffic data, analyze it for any unusual patterns or performance issues.
  If you detect an anomaly, provide a description of the anomaly and suggest steps to remediate it.
  If no anomalies are detected, indicate that no anomaly was detected.

  API Traffic Data:
  {{apiTrafficData}}

  Format your response as a JSON object conforming to the following schema.  The schema Zod descriptions are instructions for how to populate the fields:
  {{json schema=AnomalyRemediationOutputSchema}}
  `,
});

const anomalyDetectionAndRemediationFlow = ai.defineFlow(
  {
    name: 'anomalyDetectionAndRemediationFlow',
    inputSchema: AnomalyDetectionInputSchema,
    outputSchema: AnomalyRemediationOutputSchema,
  },
  async input => {
    const {output} = await anomalyDetectionPrompt(input);
    return output!;
  }
);
