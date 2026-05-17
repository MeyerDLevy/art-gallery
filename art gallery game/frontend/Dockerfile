# --- Build stage ---------------------------------------------------------
FROM node:20-alpine AS build
WORKDIR /app

# Install deps with cache-friendly ordering
COPY package.json package-lock.json* ./
RUN npm install

COPY . .

# In production the bundle calls the API at /api/* which nginx proxies.
ENV VITE_API_BASE=/api
RUN npm run build

# --- Runtime stage -------------------------------------------------------
FROM nginx:1.27-alpine AS runtime

# Drop the default nginx site config and ship our template instead.
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/templates/default.conf.template

COPY --from=build /app/dist /usr/share/nginx/html

# Railway provides $PORT. Default to 80 locally. BACKEND_URL is set per env
# (docker-compose uses http://backend:8000; on Railway, set it to the backend
# service's private URL, e.g. http://${{backend.RAILWAY_PRIVATE_DOMAIN}}).
ENV PORT=80
ENV BACKEND_URL=http://backend:8000

EXPOSE 80
# nginx's envsubst-based template runner expands $PORT and $BACKEND_URL.
CMD ["nginx", "-g", "daemon off;"]
