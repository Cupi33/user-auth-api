# Use official Node LTS image
FROM node:20-alpine

# Create app directory
WORKDIR /app

# Copy package files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the source code
COPY . .

# Expose port
EXPOSE 3001

# Start the app
CMD ["node", "src/app.js"]
