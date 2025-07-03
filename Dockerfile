# # Stage 1: Build the React app
# FROM node:18-alpine AS builder

# # Set working directory
# WORKDIR /app

# # Copy package.json and package-lock.json to install dependencies
# COPY package.json package-lock.json ./

# # Install dependencies
# RUN npm install

# # Copy the rest of the application code
# COPY . .

# # Build the React app for production
# RUN npm run build

# # Stage 2: Serve the app with nginx
# FROM nginx:alpine

# # Copy the built app from the builder stage to nginx's html directory
# COPY --from=builder /app/build /usr/share/nginx/html

# # Expose port 80 for the nginx server
# EXPOSE 80

# # Start nginx server
# CMD ["nginx", "-g", "daemon off;"]





# Stage 1: Build the React app
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json to install dependencies
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the React app for production
RUN npm run build

# Stage 2: Serve the app with nginx
FROM nginx:alpine

# ==========================================================
#          THIS IS THE NEW LINE THAT FIXES THE BUG
# ==========================================================
# Copy the custom nginx configuration file from our project
# This overwrites the default nginx config in the container
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built app from the builder stage to nginx's html directory
COPY --from=builder /app/build /usr/share/nginx/html

# Expose port 80 for the nginx server
EXPOSE 80

# Start nginx server
CMD ["nginx", "-g", "daemon off;"]