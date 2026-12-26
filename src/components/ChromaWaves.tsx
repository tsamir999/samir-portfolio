"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const FRAGMENT = `
precision mediump float;
uniform vec2 resolution;
uniform float time;
uniform vec3 colorA;
uniform vec3 colorB;
uniform vec3 colorC;
uniform float strength;

float wave(vec2 uv, float base, float freq, float speed, float phase) {
  float y = base
    + 0.16 * sin(uv.x * freq + time * speed + phase)
    + 0.06 * sin(uv.x * freq * 2.3 - time * speed * 1.4 + phase);
  float d = uv.y - y;
  return exp(-d * d * 55.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  float a = wave(uv, 0.62, 3.2, 0.22, 0.0);
  float b = wave(uv, 0.46, 2.4, -0.17, 2.1);
  float c = wave(uv, 0.32, 4.1, 0.13, 4.2);
  float total = a + b + c;
  vec3 color = (colorA * a + colorB * b + colorC * c) / max(total, 0.001);
  float alpha = min(total, 1.0) * strength;
  gl_FragColor = vec4(color * alpha, alpha);
}
`;

/** Render below device resolution: the waves are soft, so nobody can tell. */
const RENDER_SCALE = 0.5;

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.trim().replace("#", ""), 16);
  if (Number.isNaN(value)) return [0.38, 0.65, 0.98];
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Soft chromatic light waves drawn with a single full-screen shader. */
export function ChromaWaves({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;
    const program = createProgram(gl);
    if (!program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const resolution = uniform("resolution");
    const time = uniform("time");

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let onScreen = true;

    const draw = (now: number) => {
      gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (motion.matches) draw(8000);
      else if (onScreen) frame = requestAnimationFrame(loop);
    };

    const applyTheme = () => {
      const light = document.documentElement.classList.contains("light");
      const styles = getComputedStyle(document.documentElement);
      const read = (name: string) => styles.getPropertyValue(name);
      gl.uniform3f(uniform("colorA"), ...hexToRgb(read(light ? "--accent-light" : "--accent-dark")));
      gl.uniform3f(uniform("colorB"), ...hexToRgb(read("--wave-b")));
      gl.uniform3f(uniform("colorC"), ...hexToRgb(read("--wave-c")));
      gl.uniform1f(uniform("strength"), Number(read("--wave-strength")) || 0.4);
      sync();
    };

    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * RENDER_SCALE));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * RENDER_SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      sync();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    visibility.observe(canvas);
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-template"] });
    motion.addEventListener("change", sync);
    applyTheme();
    resize();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      themeObserver.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
