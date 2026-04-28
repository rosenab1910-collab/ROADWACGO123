'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { Line, OrbitControls, Stars } from '@react-three/drei';

type RoadCondition = 'excellent' | 'good' | 'fair' | 'poor' | 'critical';

type RoadPoint = {
  id?: string | number;
  name?: string;
  condition?: string;
  status?: string;
  latitude?: number;
  longitude?: number;
  lat?: number;
  lng?: number;
  coordinates?: [number, number];
  coords?: [number, number];
};

type RoadNetworkProps = {
  roads: RoadPoint[];
  className?: string;
};

type NodeDatum = {
  position: [number, number, number];
  color: string;
};

const CONDITION_COLORS: Record<RoadCondition, string> = {
  excellent: '#22c55e',
  good: '#84cc16',
  fair: '#f59e0b',
  poor: '#f97316',
  critical: '#ef4444',
};

function normalizeCondition(condition?: string, status?: string): RoadCondition {
  const value = (condition ?? status ?? 'fair').toLowerCase();
  if (value.includes('excellent')) return 'excellent';
  if (value.includes('good')) return 'good';
  if (value.includes('poor')) return 'poor';
  if (value.includes('critical') || value.includes('severe')) return 'critical';
  return 'fair';
}

function getPosition(road: RoadPoint, index: number): { lon: number; lat: number } {
  const lon = road.longitude ?? road.lng ?? road.coordinates?.[0] ?? road.coords?.[0] ?? index;
  const lat = road.latitude ?? road.lat ?? road.coordinates?.[1] ?? road.coords?.[1] ?? 0;
  return { lon, lat };
}

function normalizeRoads(roads: RoadPoint[]): NodeDatum[] {
  if (roads.length === 0) {
    return [
      { position: [-1.2, 0.1, 0], color: CONDITION_COLORS.good },
      { position: [-0.4, -0.15, 0.15], color: CONDITION_COLORS.fair },
      { position: [0.5, 0.12, -0.05], color: CONDITION_COLORS.poor },
      { position: [1.2, -0.08, 0.08], color: CONDITION_COLORS.critical },
    ];
  }

  const points = roads.map((road, index) => {
    const { lon, lat } = getPosition(road, index);
    return {
      lon,
      lat,
      color: CONDITION_COLORS[normalizeCondition(road.condition, road.status)],
    };
  });

  const lonValues = points.map((point) => point.lon);
  const latValues = points.map((point) => point.lat);
  const minLon = Math.min(...lonValues);
  const maxLon = Math.max(...lonValues);
  const minLat = Math.min(...latValues);
  const maxLat = Math.max(...latValues);
  const lonRange = maxLon - minLon || 1;
  const latRange = maxLat - minLat || 1;

  return points.map((point) => ({
    position: [((point.lon - minLon) / lonRange - 0.5) * 3.4, ((point.lat - minLat) / latRange - 0.5) * 2, 0],
    color: point.color,
  }));
}

function RoadNode({ position, color }: NodeDatum) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.08, 24, 24]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} roughness={0.35} />
    </mesh>
  );
}

export default function RoadNetwork({ roads, className }: RoadNetworkProps) {
  const nodes = useMemo(() => normalizeRoads(roads), [roads]);
  const linePoints = useMemo(
    () => nodes.map((node) => new THREE.Vector3(node.position[0], node.position[1], node.position[2])),
    [nodes],
  );

  return (
    <div className={className ?? 'h-[320px] w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-950'}>
      <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
        <ambientLight intensity={1.6} />
        <directionalLight position={[2, 3, 4]} intensity={1.8} />
        <directionalLight position={[-2, -1, 2]} intensity={0.6} />
        <group>
          <Line points={linePoints} color="#60a5fa" lineWidth={2} transparent opacity={0.5} />
          {nodes.map((node, index) => (
            <RoadNode key={roads[index]?.id ?? index} position={node.position} color={node.color} />
          ))}
        </group>
        <mesh rotation-x={-Math.PI / 2} position={[0, -0.55, 0]}>
          <planeGeometry args={[6, 6]} />
          <meshStandardMaterial color="#0f172a" transparent opacity={0.7} />
        </mesh>
        <Stars radius={40} depth={18} count={1200} factor={2} fade speed={1} />
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.9} />
      </Canvas>
    </div>
  );
}