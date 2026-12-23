"use client";

import { useEffect, useRef, type RefObject } from "react";
import { MOTION_OK } from "@/lib/gsap";

export interface PointScene {
  pointCount: number;
  /**
   * Có sẵn các uniform: u_time (giây), u_aspect, u_dot (cỡ chấm, pixel), u_pointer (-1..1 theo canvas),
   * u_spin (góc người dùng đã kéo, radian).
   */
  vertexShader: string;
  fragmentShader: string;
  createAttributes: () => { name: string; size: number; data: Float32Array }[];
  /** Cỡ chấm so với chiều cao canvas. */
  dotScale: number;
  /** Thời điểm được vẽ một lần khi người dùng tắt chuyển động. */
  stillFrameSeconds: number;
  /** Chấm đặc che nhau theo chiều sâu; tắt thì chấm trong suốt chồng lên nhau. */
  isSolid: boolean;
}

function createProgram(gl: WebGLRenderingContext, scene: PointScene): WebGLProgram {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, scene.vertexShader],
    [gl.FRAGMENT_SHADER, scene.fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      throw new Error("Không tạo được shader");
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Không liên kết được shader: ${gl.getProgramInfoLog(program)}`);
  }
  return program;
}

function start(canvas: HTMLCanvasElement, gl: WebGLRenderingContext, scene: PointScene): () => void {
  const program = createProgram(gl, scene);
  gl.useProgram(program);
  const buffers = scene.createAttributes().map(({ name, size, data }) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    return buffer;
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  if (scene.isSolid) {
    gl.enable(gl.DEPTH_TEST);
  }

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    time: uniform("u_time"),
    aspect: uniform("u_aspect"),
    dot: uniform("u_dot"),
    pointer: uniform("u_pointer"),
    spin: uniform("u_spin"),
  };
  // Chưa có chuột thì đặt xa khung hình để không chấm nào phản ứng.
  const target = { x: 0, y: -4 };
  const current = { x: 0, y: -4 };
  let spin = 0;
  let spinVelocity = 0;
  let isDragging = false;
  let elapsed = 0;

  const draw = () => {
    gl.uniform1f(uniforms.time, elapsed);
    gl.uniform2f(uniforms.pointer, current.x, current.y);
    gl.uniform1f(uniforms.spin, spin);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, scene.pointCount);
  };

  let frame = 0;
  let previous = 0;
  const animate = (now: number) => {
    // Khung đầu sau khi tạm dừng không được nhảy thời gian.
    elapsed += previous === 0 ? 0 : Math.min((now - previous) / 1000, 0.1);
    previous = now;
    current.x += (target.x - current.x) * 0.08;
    current.y += (target.y - current.y) * 0.08;
    if (!isDragging) {
      spin += spinVelocity;
      spinVelocity *= 0.95;
    }
    draw();
    frame = requestAnimationFrame(animate);
  };

  const resize = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uniforms.aspect, canvas.width / canvas.height);
    gl.uniform1f(uniforms.dot, canvas.height * scene.dotScale);
    draw();
  });

  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    previous = 0;
    if (entry?.isIntersecting) {
      frame = requestAnimationFrame(animate);
    }
  });

  const trackPointer = (event: PointerEvent) => {
    const { left, top, width, height } = canvas.getBoundingClientRect();
    target.x = ((event.clientX - left) / width) * 2 - 1;
    target.y = 1 - ((event.clientY - top) / height) * 2;
    if (isDragging) {
      spinVelocity = event.movementX / 200;
      spin += spinVelocity;
    }
  };
  const startDrag = () => {
    isDragging = true;
    spinVelocity = 0;
  };
  const endDrag = () => {
    isDragging = false;
  };

  const isAnimated = window.matchMedia(MOTION_OK).matches;
  if (isAnimated) {
    visibility.observe(canvas);
    // Nghe trên window: chữ và nút nằm đè lên canvas vẫn phải cho chấm bám theo chuột.
    window.addEventListener("pointermove", trackPointer, { passive: true });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("pointerdown", startDrag);
  } else {
    elapsed = scene.stillFrameSeconds;
  }
  resize.observe(canvas);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    visibility.disconnect();
    window.removeEventListener("pointermove", trackPointer);
    window.removeEventListener("pointerup", endDrag);
    window.removeEventListener("pointercancel", endDrag);
    canvas.removeEventListener("pointerdown", startDrag);
    buffers.forEach((buffer) => gl.deleteBuffer(buffer));
    gl.deleteProgram(program);
  };
}

/** Vẽ một đám chấm WebGL. Trình duyệt không có WebGL thì canvas để trống. scene phải là hằng ngoài component. */
export function usePointCanvas(scene: PointScene): RefObject<HTMLCanvasElement | null> {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    return canvas && gl ? start(canvas, gl, scene) : undefined;
  }, [scene]);

  return ref;
}
