/** Mỗi chấm vẽ thành một hạt cầu nhỏ có ánh sáng từ trên bên trái. */
export const BEAD_FRAGMENT_SHADER = `
precision mediump float;
varying vec3 v_color;
varying float v_shine;

void main() {
  vec2 offset = gl_PointCoord * 2.0 - 1.0;
  float distanceSquared = dot(offset, offset);
  if (distanceSquared > 1.0) discard;
  vec3 normal = vec3(offset.x, -offset.y, sqrt(1.0 - distanceSquared));
  float light = max(dot(normal, normalize(vec3(-0.45, 0.7, 0.55))), 0.0);
  vec3 color = v_color * (0.3 + 0.9 * light) + v_shine * 0.6 * light;
  float alpha = smoothstep(1.0, 0.75, distanceSquared);
  gl_FragColor = vec4(color * alpha, alpha);
}`;
