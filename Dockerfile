# Public Facturance website (facturance.com).
#
# Next.js standalone output, so the runtime image carries the server and only
# the dependencies the build actually traced, rather than the whole
# node_modules tree. The other frontends in this suite are static bundles
# served by nginx; this one renders on the server and therefore runs Node.

FROM node:22-alpine AS deps

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS build

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# A NEXT_PUBLIC_* value is inlined into the browser bundle while it is built,
# so it has to be present here and cannot be supplied at runtime.
#
# It is a public URL the browser reveals anyway - no secret belongs in a build
# argument, which is recorded in the image history.
#
# The default is the production host on purpose: an empty value would not be
# nullish, so the website's `?? "http://localhost:5174"` fallback would not fire
# and every client link would silently become a same-origin relative path.
ARG NEXT_PUBLIC_CLIENT_APP_BASE_URL=https://client.plus.facturance.com
ENV NEXT_PUBLIC_CLIENT_APP_BASE_URL=${NEXT_PUBLIC_CLIENT_APP_BASE_URL}
ARG NEXT_PUBLIC_META_PIXEL_ID=4420043298249905
ARG NEXT_PUBLIC_META_TRACKING_ENABLED=false
ARG NEXT_PUBLIC_META_VIEW_CONTENT_ENABLED=false
ARG NEXT_PUBLIC_GA4_ENABLED=false
ARG NEXT_PUBLIC_GA4_SETTINGS_VERIFIED=false
ARG NEXT_PUBLIC_GA4_MEASUREMENT_ID=
ARG NEXT_PUBLIC_ACQUISITION_CLICK_IDS=
ENV NEXT_PUBLIC_META_PIXEL_ID=${NEXT_PUBLIC_META_PIXEL_ID} \
    NEXT_PUBLIC_META_TRACKING_ENABLED=${NEXT_PUBLIC_META_TRACKING_ENABLED} \
    NEXT_PUBLIC_META_VIEW_CONTENT_ENABLED=${NEXT_PUBLIC_META_VIEW_CONTENT_ENABLED} \
    NEXT_PUBLIC_GA4_ENABLED=${NEXT_PUBLIC_GA4_ENABLED} \
    NEXT_PUBLIC_GA4_SETTINGS_VERIFIED=${NEXT_PUBLIC_GA4_SETTINGS_VERIFIED} \
    NEXT_PUBLIC_GA4_MEASUREMENT_ID=${NEXT_PUBLIC_GA4_MEASUREMENT_ID} \
    NEXT_PUBLIC_ACQUISITION_CLICK_IDS=${NEXT_PUBLIC_ACQUISITION_CLICK_IDS}
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# The standalone server binds these itself. Nothing is published from the
# container directly; compose maps this port to 127.0.0.1:3104 on the host.
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

# `standalone` holds server.js and its traced dependencies. The static assets
# and public/ are deliberately NOT part of that trace and have to be placed
# beside it, or every asset request 404s while the pages still render.
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public

USER node

EXPOSE 3000

CMD ["node", "server.js"]
