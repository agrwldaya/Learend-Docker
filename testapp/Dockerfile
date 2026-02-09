# Use newer Node.js version (20 or 22)
FROM node

# Set working directory
WORKDIR /myapp

# Copy dependency files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all other files
COPY . .

# Expose Vite port
EXPOSE 5173

# Start Vite server and make it accessible from host
CMD ["npm", "run", "dev", "--", "--host"]
