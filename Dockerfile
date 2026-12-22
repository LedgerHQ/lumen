# Serves a prebuilt Storybook (static site) with nginx. The Storybook is built in
# GitHub Actions, never here: the build needs the whole Nx workspace and a large
# Node heap. Build args: STATIC_DIR = path of the built storybook-static dir.
#   docker build --build-arg STATIC_DIR=libs/ui-react/storybook-static .
ARG STATIC_DIR=libs/ui-react/storybook-static

FROM jfrog.ledgerlabs.net/ossproxy-oci-proxy-dockerio/nginxinc/nginx-unprivileged:1.28-alpine
ARG STATIC_DIR

COPY deploy/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY ${STATIC_DIR} /usr/share/nginx/html

# Port 3000 is the contract with the web-app-helm values (service.targetPort).
EXPOSE 3000
