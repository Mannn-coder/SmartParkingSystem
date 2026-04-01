'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { predictAvailability } from '@/app/actions/parking';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { parkingZonesData } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { PredictiveAvailabilityOutput } from '@/ai/flows/predictive-availability-flow';
import { Loader2, Zap, AlertTriangle, CheckCircle, BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

const formSchema = z.object({
  location: z.string().min(1, 'Please select a location.'),
  predictionTime: z.string().min(1, 'Please enter a time for prediction.'),
});

const ConfidenceIcon = ({ confidence }: { confidence: 'High' | 'Medium' | 'Low' }) => {
    switch (confidence) {
        case 'High':
            return <CheckCircle className="h-5 w-5 text-green-500" />;
        case 'Medium':
            return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
        case 'Low':
            return <AlertTriangle className="h-5 w-5 text-red-500" />;
    }
}

export function PredictionForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictiveAvailabilityOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: '',
      predictionTime: 'tomorrow at 5pm',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await predictAvailability(values);
      setResult(response);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <BrainCircuit className="text-primary"/>
            Parking Availability Predictor
        </CardTitle>
        <CardDescription>
          Use our AI to predict parking availability for a future date and time.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a parking zone" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {parkingZonesData.map(zone => (
                        <SelectItem key={zone.id} value={zone.name}>{zone.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="predictionTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prediction Time</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 'next Monday at 3 PM'" {...field} />
                  </FormControl>
                  <FormDescription>
                    Enter a time in natural language (e.g., "in 2 hours", "tonight at 8pm").
                  </FormDescription>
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
                  Predicting...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-4 w-4" />
                  Predict Availability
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
            {result && result.predictions && (
                <div className="space-y-4 pt-4">
                    {result.predictions.map((prediction, index) => (
                        <Card key={index} className="bg-background">
                            <CardHeader>
                                <CardTitle className="text-lg">{prediction.location}</CardTitle>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <ConfidenceIcon confidence={prediction.predictionConfidence}/>
                                    <span>Confidence: </span>
                                    <Badge variant={prediction.predictionConfidence === 'High' ? 'default' : prediction.predictionConfidence === 'Medium' ? 'secondary' : 'destructive'}>{prediction.predictionConfidence}</Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-4xl font-bold text-primary">{prediction.predictedAvailableSpots}</p>
                                <p className="text-muted-foreground">Predicted Available Spots</p>
                                <p className="mt-4 text-sm text-muted-foreground italic">"{prediction.reasoning}"</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
