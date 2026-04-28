import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';

import RoadDetailHero from '@/components/roads/RoadDetailHero';
import RoadDetailMap from '@/components/roads/RoadDetailMap';
import ConditionChart from '@/components/roads/ConditionChart';
import BudgetBreakdown from '@/components/roads/BudgetBreakdown';
import ContractorCard from '@/components/roads/ContractorCard';
import IssuesList from '@/components/roads/IssuesList';
import RoadTimeline from '@/components/roads/RoadTimeline';
import SaveRoadButton from '@/components/roads/SaveRoadButton';
import ShareRoadButton from '@/components/roads/ShareRoadButton';

import roadsData from '@/data/roads.json';
import complaintsData from '@/data/complaints.json';
import budgetsData from '@/data/budgets.json';
import contractorsData from '@/data/contractors.json';

type RouteParams = {
  id: string;
};

type RoadRecord = {
  id: string | number;
  name?: string;
  road_name?: string;
  road_type?: string;
  type?: string;
  condition?: string;
  severity?: string;
  status?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  lat?: number;
  lng?: number;
  length_km?: number;
  length?: number;
  description?: string;
  last_inspected?: string;
  updated_at?: string;
};

type RelatedRecord = {
  id?: string | number;
  road_id?: string | number;
  created_at?: string;
  title?: string;
  complaint?: string;
  description?: string;
  severity?: string;
  status?: string;
  [key: string]: unknown;
};

const roads = roadsData as RoadRecord[];
const complaints = complaintsData as RelatedRecord[];
const budgets = budgetsData as RelatedRecord[];
const contractors = contractorsData as RelatedRecord[];

const normalize = (value: string | number | undefined): string => String(value ?? '').trim();

function findRoad(id: string): RoadRecord | undefined {
  return roads.find((road) => normalize(road.id) === id);
}

function getRoadName(road: RoadRecord): string {
  return road.name ?? road.road_name ?? `Road ${road.id}`;
}

function getRoadType(road: RoadRecord): string {
  return road.road_type ?? road.type ?? 'Unknown';
}

function getRoadCondition(road: RoadRecord): string {
  return road.condition ?? 'Unknown';
}

function getRoadSeverity(road: RoadRecord): string {
  return road.severity ?? road.status ?? 'Unknown';
}

export function generateMetadata({ params }: { params: RouteParams }): Metadata {
  const road = findRoad(params.id);

  if (!road) {
    return { title: 'Road not found | Road Watch' };
  }

  const name = getRoadName(road);

  return {
    title: `${name} | Road Watch`,
    description: road.description ?? `Road details for ${name}.`,
  };
}

export default function RoadDetailPage({ params }: { params: RouteParams }) {
  const road = findRoad(params.id);

  if (!road) {
    notFound();
  }

  const roadId = normalize(road.id);
  const roadName = getRoadName(road);
  const roadComplaints = complaints.filter((item) => normalize(item.road_id) === roadId);
  const roadBudgets = budgets.filter((item) => normalize(item.road_id) === roadId);
  const roadContractors = contractors.filter((item) => normalize(item.road_id) === roadId);

  const detailRoad = {
    id: roadId,
    name: roadName,
    road_type: getRoadType(road),
    condition: getRoadCondition(road),
    severity: getRoadSeverity(road),
    location: road.location ?? 'Location unavailable',
    latitude: road.latitude ?? road.lat,
    longitude: road.longitude ?? road.lng,
    length_km: road.length_km ?? road.length,
    description: road.description ?? 'No description available.',
    last_inspected: road.last_inspected,
    updated_at: road.updated_at,
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link href="/dashboard" className="text-sm text-slate-300 transition hover:text-white">
          ← Back to dashboard
        </Link>

        <div className="flex items-center gap-2">
          <SaveRoadButton roadId={roadId} roadName={roadName} />
          <ShareRoadButton roadId={roadId} roadName={roadName} />
        </div>
      </div>

      <RoadDetailHero road={detailRoad} />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <RoadDetailMap road={detailRoad} />
          <ConditionChart road={detailRoad} />
          <IssuesList complaints={roadComplaints} />
          <RoadTimeline road={detailRoad} complaints={roadComplaints} />
        </div>

        <div className="space-y-6">
          <BudgetBreakdown budgets={roadBudgets} roadName={roadName} />
          <ContractorCard contractors={roadContractors} roadName={roadName} />
        </div>
      </div>
    </main>
  );
}
