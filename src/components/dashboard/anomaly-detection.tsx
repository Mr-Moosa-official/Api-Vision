"use client";

import { useState } from "react";
import { Bot, Loader2, ShieldCheck, ShieldOff } from "lucide-react";
import { detectAnomaliesAndSuggestRemediation, type AnomalyRemediationOutput } from "@/ai/flows/anomaly-detection-and-remediation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { apiTrafficData } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

export function AnomalyDetection() {
  const [analysisResult, setAnalysisResult] = useState<AnomalyRemediationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalysis = async () => {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await detectAnomaliesAndSuggestRemediation({
        apiTrafficData: JSON.stringify(apiTrafficData, null, 2),
      });
      setAnalysisResult(result);
    } catch (error) {
      console.error("Anomaly detection failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not analyze API traffic data. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium font-headline">AI Anomaly Detection</CardTitle>
        <Bot className="h-5 w-5 text-accent" />
      </CardHeader>
      <CardContent className="flex flex-col flex-grow justify-between">
        <p className="text-sm text-muted-foreground mb-4">
          Use AI to automatically detect unusual traffic patterns or performance issues and get remediation suggestions.
        </p>

        {isLoading && (
          <div className="flex flex-col items-center justify-center flex-grow space-y-4 my-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-muted-foreground">Analyzing API traffic data...</p>
          </div>
        )}

        {analysisResult && (
          <div className="my-4 flex-grow">
            {analysisResult.anomalyDetected ? (
              <Alert variant="destructive">
                <ShieldOff className="h-4 w-4" />
                <AlertTitle className="font-bold">Anomaly Detected!</AlertTitle>
                <AlertDescription className="mt-2 space-y-2">
                  <p><strong className="text-destructive-foreground/80">Description:</strong> {analysisResult.anomalyDescription}</p>
                  <p><strong className="text-destructive-foreground/80">Suggested Remediation:</strong> {analysisResult.suggestedRemediation}</p>
                </AlertDescription>
              </Alert>
            ) : (
              <Alert>
                <ShieldCheck className="h-4 w-4 text-primary" />
                <AlertTitle className="font-bold text-primary">No Anomalies Detected</AlertTitle>
                <AlertDescription>
                  API traffic appears normal. No unusual patterns or performance issues were found.
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}

        <Button onClick={handleAnalysis} disabled={isLoading} className="w-full mt-auto">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Analyze Traffic"
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
