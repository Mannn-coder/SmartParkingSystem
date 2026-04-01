'use server';

import {
  predictAvailability as predictAvailabilityFlow,
  type PredictiveAvailabilityInput,
  type PredictiveAvailabilityOutput,
} from '@/ai/flows/predictive-availability-flow';

import {
  personalizedParkingRecommendation as personalizedParkingRecommendationFlow,
  type PersonalizedParkingRecommendationInput,
  type PersonalizedParkingRecommendationOutput,
} from '@/ai/flows/personalized-parking-recommendation-flow';

export async function predictAvailability(
  input: PredictiveAvailabilityInput
): Promise<PredictiveAvailabilityOutput> {
  try {
    const result = await predictAvailabilityFlow(input);
    return result;
  } catch (error) {
    console.error('Error in predictAvailability action:', error);
    throw new Error('Failed to predict availability due to a server error.');
  }
}

export async function personalizedParkingRecommendation(
  input: PersonalizedParkingRecommendationInput
): Promise<PersonalizedParkingRecommendationOutput> {
  try {
    const result = await personalizedParkingRecommendationFlow(input);
    return result;
  } catch (error) {
    console.error('Error in personalizedParkingRecommendation action:', error);
    throw new Error('Failed to get recommendation due to a server error.');
  }
}
