# Despliegue de Aplicación Web con Contenedores Docker

Este proyecto es una aplicación web de lista de items que demuestra la orquestación de una arquitectura de tres niveles (MongoDB, Backend en Express.js, Frontend en React.js con Vite) utilizando comandos puros de Docker, redes, volumen de datos y Nginx como proxy inverso.

## Tecnologías Utilizadas
- **Base de datos:** MongoDB.
- **Backend:** Node.js con Express y Mongoose.
- **Frontend:** React (usando Vite).
- **Servidor Web y Proxy:** Nginx.
- **Contenedores:** Docker usando builds *multi-stage*.

---

## Instrucciones de Despliegue

La solución se levanta **exclusivamente con comandos Docker**, sin usar utilidades como docker-compose. Por favor sigue los pasos en el orden indicado en la terminal, situado dentro del directorio raíz (`App /`).

### 1. Construcción de Imágenes
Las imágenes del backend y frontend usan *multi-stage builds*.
```sh
# Construir imagen del backend
docker build -t mi-backend ./back

# Construir imagen del frontend
docker build -t mi-frontend ./front
```

### 2. Creación de Redes
Existen dos redes aisladas para asegurar la comunicación estricta:
```sh
# Red para la comunicación entre Frontend y Backend
docker network create front-back

# Red para la comunicación entre Backend y Base de Datos
docker network create back-db
```

### 3. Creación de Volumen
La base de datos utilizará un volumen que le permitirá recuperar datos entre reinicios del contenedor:
```sh
docker volume create db-data
```

### 4. Ejecución de Contenedores

**A) Desplegar Base de Datos (Conectada a la red `back-db`)**
```sh
docker run -d --name db --network back-db -v db-data:/data/db mongo:latest
```

**B) Desplegar Backend (Conectado a ambas redes)**
Al crear un contenedor por comando solo podemos asignarle de inicio una red. Le conectaremos la segunda inmediatamente después.
```sh
docker run -d --name backend --network back-db mi-backend
docker network connect front-back backend
```

**C) Desplegar Frontend (Conectado a la red `front-back` y expuesto externamente)**
El frontend sirve a través de Nginx y al mismo tiempo delega la ruta `/api/` como proxy inverso hacia `http://backend:3000/`.
```sh
docker run -d --name frontend --network front-back -p 8080:80 mi-frontend
```

---

## Verificación

Una vez que los tres contenedores estén corriendo, abre tu navegador web e ingresa a:
[http://localhost:8080](http://localhost:8080)

1. En la aplicación de React podrás escribir el nombre de un item y pinchar en "Agregar".
2. La pantalla listará los items recuperados de la base de datos almacenada.
3. Si eliminas el contenedor de base de datos y vuelves a montarlo usando el mismo volumen `-v db-data:/data/db`, los items creados persistirán.
