"use client";

import { cn } from "@/lib/cn";
import { BEAD_FRAGMENT_SHADER } from "./bead-shader";
import { SIGNAL_COLORS } from "./signal-colors";
import { usePointCanvas, type PointScene } from "./use-point-canvas";

const POINT_COUNT = 16_000;

const VERTEX_SHADER = `${SIGNAL_COLORS}
attribute vec4 a_point; // xyz trên mặt cầu đơn vị, w ngẫu nhiên 0..1
uniform float u_time;
uniform float u_aspect;
uniform float u_dot;
uniform vec2 u_pointer;
uniform float u_spin;
varying vec3 v_color;
varying float v_shine;

void main() {
  float turn = u_time * 0.05 + u_spin;
  float c = cos(turn);
  float s = sin(turn);
  vec3 n = vec3(c * a_point.x + s * a_point.z, a_point.y, c * a_point.z - s * a_point.x);
  float ct = cos(0.42);
  float st = sin(0.42);
  n = vec3(n.x, ct * n.y - st * n.z, st * n.y + ct * n.z);

  // Hai dải sóng âm chạy vòng quanh quả cầu
  float longitude = atan(a_point.z, a_point.x);
  float wave = 0.16 * sin(longitude * 5.0 + u_time * 0.5) * sin(longitude * 2.0);
  float band = exp(-pow((a_point.y - 0.42 - wave) * 13.0, 2.0)) + exp(-pow((a_point.y + 0.12 + wave) * 13.0, 2.0));
  float voice = band * step(0.45, a_point.w) * (0.55 + 0.45 * sin(u_time * 2.0 + a_point.w * 40.0));

  // Quả cầu lớn, tâm nằm dưới mép khung nên chỉ thấy nửa trên
  float fit = min(u_aspect / 1.5, 1.0);
  vec3 center = vec3(0.0, -1.02, 0.0);
  vec3 p = n * 1.55 * fit + center;
  float depth = 4.2 - p.z;
  vec2 screen = vec2(p.x / u_aspect, p.y) * 3.6 / depth;
  float near = exp(-dot((screen - u_pointer) * vec2(u_aspect, 1.0), (screen - u_pointer) * vec2(u_aspect, 1.0)) * 14.0);

  // Hạt gần chuột nhô ra khỏi mặt cầu
  p += n * near * (0.05 + 0.13 * a_point.w);
  depth = 4.2 - p.z;
  float facing = n.z;
  // Mặt sau đẩy ra ngoài khung: chấm cỡ 0 vẫn bị một số trình duyệt vẽ thành 1 pixel
  gl_Position = facing > -0.05
    ? vec4(p.x / u_aspect * 3.6, p.y * 3.6, (depth - 4.0) * 0.1 * depth, depth)
    : vec4(2.0, 2.0, 2.0, 1.0);

  float glow = clamp(voice + near * 1.2, 0.0, 1.0);
  gl_PointSize = u_dot * (0.55 + 0.6 * a_point.w + glow * 0.9) / depth;
  float rim = pow(1.0 - clamp(facing, 0.0, 1.0), 2.0);
  vec3 base = mix(ACCENT_DEEP * 0.6, ACCENT, rim * 0.9 + a_point.w * 0.12);
  v_color = mix(base, ACCENT_FG, glow);
  v_shine = glow;
}`;

const SCENE: PointScene = {
  pointCount: POINT_COUNT,
  vertexShader: VERTEX_SHADER,
  fragmentShader: BEAD_FRAGMENT_SHADER,
  dotScale: 0.05,
  stillFrameSeconds: 3,
  isSolid: true,
  createAttributes: () => {
    const points = new Float32Array(POINT_COUNT * 4);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let index = 0; index < POINT_COUNT; index++) {
      const y = 1 - (2 * (index + 0.5)) / POINT_COUNT;
      const radius = Math.sqrt(1 - y * y);
      const angle = index * goldenAngle;
      points.set([Math.cos(angle) * radius, y, Math.sin(angle) * radius, Math.random()], index * 4);
    }
    return [{ name: "a_point", size: 4, data: points }];
  },
};

/** Quả cầu chấm: hạt sáng và nhô lên quanh chuột, kéo để xoay. */
export function DotGlobe({ className }: { className?: string }) {
  return (
    <canvas
      ref={usePointCanvas(SCENE)}
      aria-hidden="true"
      className={cn("cursor-grab touch-pan-y active:cursor-grabbing", className)}
    />
  );
}
