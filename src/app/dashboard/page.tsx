"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ComplaintQueue } from "@/components/dashboard/ComplaintQueue";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { OfficerTable } from "@/components/dashboard/OfficerTable";
import { IndiaMap } from "@/components/dashboard/IndiaMap";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { SystemHealth } from "@/components/dashboard/SystemHealth";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { ReportGenerator } from "@/components/dashboard/ReportGenerator";
import { AssignmentPanel } from "@/components/dashboard/AssignmentPanel";
import { BudgetOverview } from "@/components/dashboard/BudgetOverview";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { AlertTriangle, CheckCircle2, MessageSquare, TrendingUp } from "lucide-react";

const metrics = [
  {
    title: "Total Complaints",
    value: "12,847",
    change: "+247 today",
    positive: false,
    icon: MessageSquare,
  },
  {
    title: "Resolved",
    value: "8,934",
    change: "+127 today",
    positive: true,
    icon: CheckCircle2,
  },
  {
    title: "Critical Issues",
    value: "234",
    change: "-12 today",
    positive: true,
    icon: AlertTriangle,
  },
  {
    title: "Budget Tracked",
    value: "₹452 Cr",
    change: "₹452 Crore",
    positive: true,
    icon: TrendingUp,
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuthStore();

  useEffect(() => {
    if (!user || (user.role !== "admin" && user.role !== "officer")) {
      router.replace("/");
    }
  }, [router, user]);

  if (!user || (user.role !== "admin" && user.role !== "officer")) {
    return null;
  }

  return (
    <div className="min-h-screen pb-20">
      <DashboardHeader
        userName={user.name}
        title="Admin Dashboard"
        subtitle="Operational overview and live activity"
      />

      <div className="grid grid-cols-2 gap-4 px-4 mb-6 md:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            icon={metric.icon}
            tone={metric.positive ? "primary" : "danger"}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 px-4 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ComplaintQueue />
          <AssignmentPanel />
          <PerformanceChart />
          <OfficerTable />
          <BudgetOverview />
          <ReportGenerator />
        </div>

        <div className="space-y-6">
          <IndiaMap />
          <ActivityFeed />
          <SystemHealth />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
