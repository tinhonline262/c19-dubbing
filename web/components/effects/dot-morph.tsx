"use client";

import { cn } from "@/lib/cn";
import { BEAD_FRAGMENT_SHADER } from "./bead-shader";
import { usePointCanvas, type PointScene } from "./use-point-canvas";

// Phỏng theo Swarm Intelligence và ParticleMorph của motion-primitives-website (MIT).
const POINT_COUNT = 7000;

const VERTEX_SHADER = `
attribute vec3 a_voice;
attribute vec3 a_workers;
attribute vec3 a_video;
attribute float a_seed;
uniform float u_time;
uniform float u_aspect;
uniform float u_dot;
uniform vec2 u_pointer;
uniform float u_spin;
varying vec3 v_color;
varying float v_shine;

const vec3 VOICE_COLOR = vec3(0.62, 0.68, 0.80);
const vec3 WORKERS_COLOR = vec3(0.27, 0.41, 1.0);
const vec3 VIDEO_COLOR = vec3(0.62, 0.72, 1.0);

void main() {
  // Mỗi hình đứng yên rồi các hạt lần lượt bay sang hình kế tiếp
  float cycle = mod(u_time / 5.0, 3.0);
  float move = smoothstep(0.0, 1.0, clamp((fract(cycle) - 0.6 - a_seed * 0.15) / 0.25, 0.0, 1.0));
  vec3 from = cycle < 1.0 ? a_voice : (cycle < 2.0 ? a_workers : a_video);
  vec3 to = cycle < 1.0 ? a_workers : (cycle < 2.0 ? a_video : a_voice);
  vec3 fromColor = cycle < 1.0 ? VOICE_COLOR : (cycle < 2.0 ? WORKERS_COLOR : VIDEO_COLOR);
  vec3 toColor = cycle < 1.0 ? WORKERS_COLOR : (cycle < 2.0 ? VIDEO_COLOR : VOICE_COLOR);
  float flight = sin(move * 3.14159);
  vec3 p = mix(from, to, move);
  p += flight * 0.3 * vec3(sin(a_seed * 61.0), cos(a_seed * 47.0), sin(a_seed * 83.0));

  // Lắc qua lại thay vì quay tròn, để sóng âm và nút phát luôn quay mặt về người xem
  float turn = 0.55 * sin(u_time * 0.5) + u_spin;
  float c = cos(turn);
  float s = sin(turn);
  p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
  float ct = cos(0.22);
  float st = sin(0.22);
  p = vec3(p.x, ct * p.y - st * p.z, st * p.y + ct * p.z);

  float depth = 5.0 - p.z;
  vec2 view = vec2(u_aspect, 1.0);
  vec2 away = p.xy * 2.8 / depth - u_pointer * view;
  float near = exp(-dot(away, away) * 9.0);
  p.xy += normalize(away + 0.0001) * near * (0.35 + 0.35 * a_seed);
  p.z += near * a_seed * 0.6;

  depth = 5.0 - p.z;
  gl_Position = vec4(p.x * 2.8 / u_aspect, p.y * 2.8, (depth - 5.0) * 0.2 * depth, depth);
  gl_PointSize = u_dot * (0.7 + 0.6 * a_seed) / depth;
  v_color = mix(mix(fromColor, toColor, move), vec3(0.85, 0.92, 1.0), near);
  v_shine = max(near, flight * 0.4);
}`;

type Point = [x: number, y: number, z: number];

const between = (min: number, max: number) => min + Math.random() * (max - min);

function pointOnSphere(radius: number): Point {
  const z = between(-1, 1);
  const angle = between(0, Math.PI * 2);
  const ring = Math.sqrt(1 - z * z) * radius;
  return [Math.cos(angle) * ring, Math.sin(angle) * ring, z * radius];
}

/** Bảy cột tròn cao thấp như sóng âm. */
function pointOnVoice(): Point {
  const heights = [0.35, 0.8, 0.5, 1.15, 0.65, 0.95, 0.3];
  const bar = Math.floor(Math.random() * heights.length);
  const height = heights[bar] ?? 0;
  const angle = between(0, Math.PI * 2);
  return [(bar - 3) * 0.42 + Math.cos(angle) * 0.11, between(-height, height), Math.sin(angle) * 0.11];
}

/** Ba quả cầu: ba máy xử lý. */
function pointOnWorkers(): Point {
  const [x, y, z] = pointOnSphere(0.55);
  const centers: Point[] = [
    [-0.85, -0.5, 0.2],
    [0.85, -0.5, 0.2],
    [0, 0.8, -0.2],
  ];
  const center = centers[Math.floor(Math.random() * centers.length)] ?? [0, 0, 0];
  return [x + center[0], y + center[1], z + center[2]];
}

/** Nút phát: hai mặt tam giác và viền nối chúng. */
function pointOnVideo(): Point {
  const corners: [number, number][] = [
    [-0.85, 1.15],
    [-0.85, -1.15],
    [1.2, 0],
  ];
  const isEdge = Math.random() < 0.4;
  let weights = [Math.random(), Math.random(), Math.random()].map((value) => -Math.log(value));
  if (isEdge) {
    weights[Math.floor(Math.random() * 3)] = 0;
  }
  const total = weights.reduce((sum, value) => sum + value, 0);
  weights = weights.map((value) => value / total);
  const x = corners.reduce((sum, corner, index) => sum + corner[0] * (weights[index] ?? 0), 0);
  const y = corners.reduce((sum, corner, index) => sum + corner[1] * (weights[index] ?? 0), 0);
  return [x, y, isEdge ? between(-0.25, 0.25) : Math.random() < 0.5 ? -0.25 : 0.25];
}

function samplePoints(createPoint: () => Point): Float32Array {
  const points = new Float32Array(POINT_COUNT * 3);
  for (let index = 0; index < POINT_COUNT; index++) {
    points.set(createPoint(), index * 3);
  }
  return points;
}

const SCENE: PointScene = {
  pointCount: POINT_COUNT,
  vertexShader: VERTEX_SHADER,
  fragmentShader: BEAD_FRAGMENT_SHADER,
  dotScale: 0.064,
  stillFrameSeconds: 1,
  isSolid: true,
  createAttributes: () => [
    { name: "a_voice", size: 3, data: samplePoints(pointOnVoice) },
    { name: "a_workers", size: 3, data: samplePoints(pointOnWorkers) },
    { name: "a_video", size: 3, data: samplePoints(pointOnVideo) },
    { name: "a_seed", size: 1, data: Float32Array.from({ length: POINT_COUNT }, Math.random) },
  ],
};

/** Giọng nói → ba máy → video. Hạt né chuột, kéo để xoay. */
export function DotMorph({ className }: { className?: string }) {
  return (
    <canvas
      ref={usePointCanvas(SCENE)}
      aria-hidden="true"
      className={cn("cursor-grab touch-pan-y active:cursor-grabbing", className)}
    />
  );
}
