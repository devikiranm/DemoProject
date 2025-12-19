# Simple Docker image for TestProject (DemoProject)
FROM node:20-alpine

# Create app directory
WORKDIR /usr/src/app

ENV NODE_ENV=production

# Install production dependencies
COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm install --production

# Bundle app source (including src, tests, config)
# Tests are not run inside the container; they are intended to be run in CI before building the image.
COPY . .

# Expose the port the app runs on
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
