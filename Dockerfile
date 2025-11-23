# Imagen base
FROM node:18

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./
RUN npm install

# Copiar todo el proyecto
COPY . .

# Exponer puerto (Cloud Run usa 8080)
EXPOSE 8080

# Comando de inicio
CMD ["npm", "start"]
