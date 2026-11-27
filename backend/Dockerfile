# CivicFlow AI - Backend Dockerfile
# Multi-stage build: compile with Maven, run with slim JRE

# ---- Build Stage ----
FROM maven:3.9.6-eclipse-temurin-17 AS builder
WORKDIR /build
COPY pom.xml .
# Download dependencies first (layer caching)
RUN mvn dependency:go-offline -q
COPY src ./src
RUN mvn clean package -DskipTests -q

# ---- Runtime Stage ----
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Create data directory for H2 file database
RUN mkdir -p /app/data

# Copy the built JAR
COPY --from=builder /build/target/civicflow-backend-1.0.0.jar app.jar

# Expose port (Render uses PORT env var)
EXPOSE 8080

# Run with production profile
ENTRYPOINT ["java", \
  "-Djava.security.egd=file:/dev/./urandom", \
  "-Dserver.port=${PORT:-8080}", \
  "-jar", "app.jar"]
