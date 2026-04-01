'use server';
/**
 * @fileOverview An AI agent that provides personalized, optimal parking spot recommendations.
 *
 * - personalizedParkingRecommendation - A function that handles the parking spot recommendation process.
 * - PersonalizedParkingRecommendationInput - The input type for the personalizedParkingRecommendation function.
 * - PersonalizedParkingRecommendationOutput - The return type for the personalizedParkingRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedParkingRecommendationInputSchema = z.object({
  destination: z.string().describe('The user\'s target destination for parking.'),
  preferredArrivalTime: z.string().describe('The user\'s preferred arrival time at the destination (e.g., "2024-07-20T10:00:00Z" or "10:00 AM").'),
  currentTrafficConditions: z.string().describe('A textual description of current traffic conditions in the area (e.g., "Heavy traffic around downtown", "Light traffic everywhere").'),
});
export type PersonalizedParkingRecommendationInput = z.infer<typeof PersonalizedParkingRecommendationInputSchema>;

const RecommendedSpotSchema = z.object({
  spotId: z.string().describe('A unique identifier for the recommended parking spot.'),
  address: z.string().describe('The full address of the recommended parking spot.'),
  estimatedWalkingTimeMinutes: z.number().describe('The estimated walking time in minutes from the parking spot to the destination.'),
  estimatedCost: z.string().describe('The estimated cost of parking in INR (e.g., "₹100/hour", "Free", "₹300 for 3 hours").'),
  reasoning: z.string().describe('A brief explanation of why this spot is recommended, considering destination, arrival time, and traffic.'),
});

const PersonalizedParkingRecommendationOutputSchema = z.object({
  recommendedSpot: RecommendedSpotSchema.describe('The optimal parking spot recommendation.'),
});
export type PersonalizedParkingRecommendationOutput = z.infer<typeof PersonalizedParkingRecommendationOutputSchema>;

export async function personalizedParkingRecommendation(input: PersonalizedParkingRecommendationInput): Promise<PersonalizedParkingRecommendationOutput> {
  return personalizedParkingRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedParkingRecommendationPrompt',
  input: {schema: PersonalizedParkingRecommendationInputSchema},
  output: {schema: PersonalizedParkingRecommendationOutputSchema},
  prompt: `You are an intelligent parking recommender tool. Your goal is to provide the single most optimal parking spot recommendation based on the user's destination, preferred arrival time, and current traffic conditions.\n\nConsider the following information:\nDestination: {{{destination}}}\nPreferred Arrival Time: {{{preferredArrivalTime}}}\nCurrent Traffic Conditions: {{{currentTrafficConditions}}}\n\nBased on this, recommend the single best parking spot. Provide a unique spot ID, its full address, the estimated walking time to the destination in minutes, a low estimated cost in INR, and a clear reasoning for your recommendation. Make sure the spot ID is a simple unique string (e.g., "SPOT123").`,
});

const personalizedParkingRecommendationFlow = ai.defineFlow(
  {
    name: 'personalizedParkingRecommendationFlow',
    inputSchema: PersonalizedParkingRecommendationInputSchema,
    outputSchema: PersonalizedParkingRecommendationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('No recommendation was generated.');
    }
    return output;
  }
);
