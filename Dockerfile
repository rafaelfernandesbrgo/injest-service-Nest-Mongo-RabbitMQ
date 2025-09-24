FROM node:22-alpine3.20

# Install dumb-init for process management
RUN apk add --no-cache dumb-init

# Create working directory
WORKDIR /usr/src/app

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001

# Copy dependency files
COPY --chown=nestjs:nodejs package*.json ./

# Install dependencies (including devDependencies)
RUN npm ci && npm cache clean --force

# Switch to non-root user
USER nestjs

# Copy source code
COPY --chown=nestjs:nodejs . .

# Expose ports
EXPOSE 3000 9229

# Use dumb-init for process management
ENTRYPOINT ["dumb-init", "--"]

# Default command
CMD ["npm", "run", "start:nest"]