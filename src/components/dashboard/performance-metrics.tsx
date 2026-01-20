import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, AlertTriangle, Timer } from "lucide-react"
import { performanceMetrics } from "@/lib/mock-data"

export function PerformanceMetrics() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">P95 Latency</CardTitle>
          <Timer className="h-4 w-4 text-muted-foreground text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{performanceMetrics.p95Latency}ms</div>
          <p className="text-xs text-muted-foreground">95% of requests are faster than this</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{performanceMetrics.errorRate}%</div>
          <p className="text-xs text-muted-foreground">Compared to last hour</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Throughput</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{performanceMetrics.throughput} RPM</div>
          <p className="text-xs text-muted-foreground">Requests per minute</p>
        </CardContent>
      </Card>
    </div>
  )
}
