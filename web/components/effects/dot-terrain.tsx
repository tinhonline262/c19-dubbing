"use client";

import { SIGNAL_COLORS } from "./signal-colors";
import { usePointCanvas, type PointScene } from "./use-point-canvas";

const COLUMNS = 260;
const ROWS = 110;

const VERTEX_SHADER = `${SIGNAL_COLORS}
attribute vec2 a_cell;
uniform float u_time;
uniform float u_aspect;
uniform float u_dot;
uniform vec2 u_pointer;
varying vec3 v_color;
varying float v_alpha;

const vec3 SOURCE = vec3(0.50, 0.56, 0.68);
const vec3 HEAD = vec3(0.88, 0.92, 1.0);

void main() {
  float x = (a_cell.x - 0.5) * 13.0;
  float z = a_cell.y * 7.0;

  // Các đỉnh hẹp nối nhau như dạng sóng của một câu nói
  float syllables = 0.5 + 0.5 * sin(x * 4.2 + u_time * 0.5) * sin(x * 1.7 - u_time * 0.3);
  float sentence = exp(-pow((x - 1.1) / 3.0, 2.0));
  float ridge = exp(-pow((z - 3.4) / 1.25, 2.0));
  float y = 2.3 * syllables * sentence * ridge + 0.1 * sin(x * 1.5 + z * 1.8 + u_time * 0.4);

  vec2 tilt = clamp(u_pointer, -1.0, 1.0);
  vec3 eye = vec3(tilt.x * 0.55, 1.75 + tilt.y * 0.3, -3.3);
  vec3 p = vec3(x, y, z) - eye;
  float c = cos(0.17);
  float s = sin(0.17);
  vec3 view = vec3(p.x, c * p.y + s * p.z, c * p.z - s * p.y);
  gl_Position = vec4(view.x * 1.75 / max(u_aspect, 0.8), view.y * 1.75 + view.z * 0.08, 0.0, view.z);
  gl_PointSize = u_dot * (0.75 + 0.5 * y) / view.z;

  // Vạch phát quét từ trái sang; phần đã qua đổi từ tiếng gốc sang tiếng Anh
  float cycle = mod(u_time * 0.8 + 3.0, 18.0);
  float head = cycle - 6.5;
  float dubbed = smoothstep(0.15, -0.15, x - head) * (1.0 - smoothstep(16.0, 18.0, cycle));
  float glow = exp(-pow((x - head) * 5.0, 2.0));
  v_color = mix(mix(SOURCE, ACCENT_HOVER, dubbed), HEAD, glow * 0.9);
  float lift = clamp(y / 1.6, 0.0, 1.0);
  v_alpha = (0.25 + 0.75 * lift + glow * 0.3) * smoothstep(7.0, 4.2, z);
}`;

const FRAGMENT_SHADER = `
precision mediump float;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float alpha = v_alpha * smoothstep(0.5, 0.32, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(v_color * alpha, alpha);
}`;

const SCENE: PointScene = {
  pointCount: COLUMNS * ROWS,
  vertexShader: VERTEX_SHADER,
  fragmentShader: FRAGMENT_SHADER,
  dotScale: 0.021,
  stillFrameSeconds: 8,
  isSolid: false,
  createAttributes: () => {
    const cells = new Float32Array(COLUMNS * ROWS * 2);
    for (let index = 0; index < COLUMNS * ROWS; index++) {
      cells[index * 2] = (index % COLUMNS) / (COLUMNS - 1);
      cells[index * 2 + 1] = Math.floor(index / COLUMNS) / (ROWS - 1);
    }
    return [{ name: "a_cell", size: 2, data: cells }];
  },
};

/** Lưới chấm dạng sóng âm, nghiêng nhẹ theo chuột. */
export function DotTerrain({ className }: { className?: string }) {
  return <canvas ref={usePointCanvas(SCENE)} aria-hidden="true" className={className} />;
}
