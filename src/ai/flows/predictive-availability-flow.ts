'use server';
/**
 * @fileOverview A Genkit flow for predicting future parking spot availability.
 *
 * - predictAvailability - A function that handles the parking availability prediction process.
 * - PredictiveAvailabilityInput - The input type for the predictAvailability function.
 * - PredictiveAvailabilityOutput - The return type for the predictAvailability function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PredictiveAvailabilityInputSchema = z.object({
  location: z.string().describe('The specific parking location for which to predict availability.'),
  predictionTime: z.string().describe('The future date and time for which to predict parking availability (e.g., \'2024-12-25T10:00:00Z\', \'next Monday at 3 PM\').'),
});
export type PredictiveAvailabilityInput = z.infer<typeof PredictiveAvailabilityInputSchema>;

const PredictiveAvailabilityOutputSchema = z.object({
  predictions: z.array(
    z.object({
      location: z.string().describe('The specific parking location.'),
      predictedAvailableSpots: z.number().describe('The predicted number of available parking spots at the specified time.'),
      predictionConfidence: z.enum(['High', 'Medium', 'Low']).describe('The confidence level of the prediction.'),
      reasoning: z.string().describe('Brief reasoning behind the prediction.'),
    })
  ).describe('An array of parking availability predictions.'),
});
export type PredictiveAvailabilityOutput = z.infer<typeof PredictiveAvailabilityOutputSchema>;

export async function predictAvailability(input: PredictiveAvailabilityInput): Promise<PredictiveAvailabilityOutput> {
  return predictiveAvailabilityFlow(input);
}

const predictiveAvailabilityPrompt = ai.definePrompt({
  name: 'predictiveAvailabilityPrompt',
  input: { schema: PredictiveAvailabilityInputSchema },
  output: { schema: PredictiveAvailabilityOutputSchema },
  prompt: `You are an intelligent parking system that predicts future parking spot availability.
Given a parking location and a future time, you need to predict the number of available spots and provide a confidence level and reasoning for your prediction.
Assume you have access to historical parking data, local events, and typical traffic patterns for accurate predictions.

Provide your response in JSON format according to the following schema:
{{{outputSchema}}}

Location: {{{location}}}
Prediction Time: {{{predictionTime}}}`,
});

const predictiveAvailabilityFlow = ai.defineFlow(
  {
    name: 'predictiveAvailabilityFlow',
    inputSchema: PredictiveAvailabilityInputSchema,
    outputSchema: PredictiveAvailabilityOutputSchema,
  },
  async (input) => {
    const { output } = await predictiveAvailabilityPrompt(input);
    return output!;
  }
);
