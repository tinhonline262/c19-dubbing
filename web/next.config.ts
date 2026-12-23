import type { NextConfig } from "next";

const config: NextConfig = {
  // Xuất tệp tĩnh: Nginx hoặc Spring Boot phục vụ được, không cần chạy Node trên server.
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  turbopack: { root: import.meta.dirname },
};

export default config;
