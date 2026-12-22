FROM maven:3.10.0-eclipse-temurin-27 AS build
WORKDIR /src
COPY . .
RUN mvn -B -q -pl coordinator -am package -DskipTests

FROM eclipse-temurin:21-jre
ENV LANG=C.UTF-8 JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=60 -Dstdout.encoding=UTF-8"
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg && rm -rf /var/lib/apt/lists/*
RUN useradd --uid 10001 --no-create-home app && install -d -o app /app/data
WORKDIR /app
COPY --from=build /src/coordinator/target/coordinator.jar app.jar
USER 10001
ENTRYPOINT ["java", "-jar", "app.jar"]
