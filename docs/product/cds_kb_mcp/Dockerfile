# Runs the committed bundle on any container host (Cloud Run, Railway, ...).
# Needs 2 GB RAM: see mcp_btp_deployment_guide.md A.9.
FROM node:22-slim
WORKDIR /app
RUN chown node:node /app
USER node
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts
# dist is prebuilt: bundling it needs the sibling cds_kb_data folder.
COPY --chown=node:node dist ./dist
CMD ["node", "dist/cds-kb-mcp.cjs"]
