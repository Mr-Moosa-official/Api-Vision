import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { PerformanceMetrics } from '@/components/dashboard/performance-metrics';
import { ApiTrafficChart } from '@/components/dashboard/api-traffic-chart';
import { AnomalyDetection } from '@/components/dashboard/anomaly-detection';
import { RouteConfiguration } from '@/components/dashboard/route-configuration';
import { RequestLogs } from '@/components/dashboard/request-logs';

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header title="API Gateway Dashboard" />
        <main className="flex-1 space-y-8 p-4 md:p-8">
          <section id="overview">
            <PerformanceMetrics />
          </section>
          
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
            <section id="traffic" className="lg:col-span-3">
              <ApiTrafficChart />
            </section>
            <section id="anomalies" className="lg:col-span-2">
              <AnomalyDetection />
            </section>
          </div>

          <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
            <section id="routes">
              <RouteConfiguration />
            </section>
            <section id="logs">
              <RequestLogs />
            </section>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
