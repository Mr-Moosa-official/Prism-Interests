'use server';
/**
 * @fileOverview This file defines a Genkit flow for refining content recommendations based on user feedback.
 *
 * refineRecommendationsWithFeedback - A function that takes user feedback and updates recommendations.
 * RefineRecommendationsWithFeedbackInput - The input type for the refineRecommendationsWithFeedback function.
 * RefineRecommendationsWithFeedbackOutput - The return type for the refineRecommendationsWithFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineRecommendationsWithFeedbackInputSchema = z.object({
  userId: z.string().describe('The ID of the user providing feedback.'),
  recommendationId: z.string().describe('The ID of the recommendation being rated.'),
  rating: z.number().min(1).max(5).describe('The user-provided rating (1-5 stars).'),
  comment: z.string().optional().describe('Optional comment providing additional feedback.'),
});
export type RefineRecommendationsWithFeedbackInput = z.infer<typeof RefineRecommendationsWithFeedbackInputSchema>;

const RefineRecommendationsWithFeedbackOutputSchema = z.object({
  success: z.boolean().describe('Indicates whether the feedback was successfully processed.'),
  message: z.string().describe('A message indicating the outcome of the feedback processing.'),
});
export type RefineRecommendationsWithFeedbackOutput = z.infer<typeof RefineRecommendationsWithFeedbackOutputSchema>;

export async function refineRecommendationsWithFeedback(input: RefineRecommendationsWithFeedbackInput): Promise<RefineRecommendationsWithFeedbackOutput> {
  return refineRecommendationsWithFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineRecommendationsWithFeedbackPrompt',
  input: {schema: RefineRecommendationsWithFeedbackInputSchema},
  output: {schema: RefineRecommendationsWithFeedbackOutputSchema},
  prompt: `You are an AI expert system that refines content recommendations based on user feedback.

  A user ({{{userId}}}) has provided the following feedback for recommendation ({{{recommendationId}}}):
  - Rating: {{{rating}}} stars
  - Comment: {{{comment}}}

  Process this feedback to improve future recommendations for this user.

  Respond with a JSON object indicating the success of processing the feedback and a message describing the outcome.
  {
    "success": true or false,
    "message": "A short message indicating the outcome."
  }`,
});

const refineRecommendationsWithFeedbackFlow = ai.defineFlow(
  {
    name: 'refineRecommendationsWithFeedbackFlow',
    inputSchema: RefineRecommendationsWithFeedbackInputSchema,
    outputSchema: RefineRecommendationsWithFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
