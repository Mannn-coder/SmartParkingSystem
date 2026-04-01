'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { personalizedParkingRecommendation } from '@/app/actions/parking';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { PersonalizedParkingRecommendationOutput } from '@/ai/flows/personalized-parking-recommendation-flow';
import { Loader2, Zap, AlertTriangle, MapPin, Clock, CreditCard, Lightbulb, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  destination: z.string().min(3, 'Please enter a valid destination.'),
  preferredArrivalTime: z.string().min(1, 'Please enter your preferred arrival time.'),
  currentTrafficConditions: z.string().min(3, 'Please describe the traffic.'),
});

export function RecommendationForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PersonalizedParkingRecommendationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      destination: 'City Center Mall',
      preferredArrivalTime: 'in 30 minutes',
      currentTrafficConditions: 'Moderate traffic on main roads',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await personalizedParkingRecommendation(values);
      setResult(response);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  }

  const recommendedSpot = result?.recommendedSpot;

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          Intelligent Recommender
        </CardTitle>
        <CardDescription>
          Let our AI find the best parking spot for you based on your destination, arrival time, and traffic.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="destination"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Destination</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 'Grand Theater'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="preferredArrivalTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred Arrival Time</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., '10:00 AM' or 'in 1 hour'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentTrafficConditions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Traffic Conditions</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 'Light traffic'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex flex-col items-stretch gap-4">
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Finding Spot...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-4 w-4" />
                  Recommend Spot
                </>
              )}
            </Button>
            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {recommendedSpot && (
              <div className="pt-4">
                <Card className="bg-background">
                  <CardHeader>
                    <CardTitle className="text-lg">Your Optimal Spot: #{recommendedSpot.spotId}</CardTitle>
                    <CardDescription>We've found the best spot for you based on your criteria.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 mt-1 text-primary" />
                      <div>
                        <p className="font-medium">Address</p>
                        <p className="text-muted-foreground">{recommendedSpot.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 mt-1 text-primary" />
                      <div>
                        <p className="font-medium">Walking Time</p>
                        <p className="text-muted-foreground">{recommendedSpot.estimatedWalkingTimeMinutes} minutes to destination</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CreditCard className="h-5 w-5 mt-1 text-primary" />
                      <div>
                        <p className="font-medium">Estimated Cost</p>
                        <p className="text-muted-foreground">{recommendedSpot.estimatedCost}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                      <Lightbulb className="h-5 w-5 mt-1 text-yellow-500" />
                      <div>
                        <p className="font-medium">Reasoning</p>
                        <p className="text-muted-foreground text-sm italic">"{recommendedSpot.reasoning}"</p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className='w-full' onClick={() => toast({ title: 'Navigation Started', description: `Routing to spot ${recommendedSpot.spotId}` })}>
                      Navigate to Spot
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
