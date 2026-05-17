import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// During `npm run dev`, requests to /api/* are proxied to the FastAPI backend
// so we don't need CORS during local dev. In production, nginx in the frontend
// Docker image proxies /api/* to the backend service (see frontend/nginx.conf).
export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        proxy: {
            "/api": {
                target: "http://localhost:8000",
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api/, ""),
            },
        },
    },
});
