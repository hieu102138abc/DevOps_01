import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isDocker = process.env.DOCKER_ENV === "true";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    proxy: {
      "/api": {
        target: isDocker ? "http://backend:4000" : "http://localhost:4000",
        changeOrigin: true,
      },
      "/auth/api": {
        target: isDocker ? "http://auth-service:5000" : "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
