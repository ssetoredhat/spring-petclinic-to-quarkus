# Spring PetClinic with Next.js Frontend

This is a modernized version of the Spring PetClinic sample application with a Next.js/React frontend and Spring Boot REST API backend.

## Project Structure

```
spring-petclinic-to-quarkus/
├── backend/              # Spring Boot REST API
│   ├── src/
│   ├── pom.xml
│   └── target/
├── frontend/             # Next.js/React SPA
│   ├── src/
│   ├── package.json
│   └── node_modules/
├── CLAUDE.md            # Development guide for Claude Code
├── LICENSE.txt
└── README.md            # This file
```

## Architecture

### Backend (Spring Boot)
- **Port**: 8080
- **Framework**: Spring Boot 4.1.0
- **Database**: H2 (in-memory, default) / MySQL / PostgreSQL
- **API**: RESTful endpoints under `/api/*`

### Frontend (Next.js)
- **Port**: 3000 (development)
- **Framework**: Next.js 16.2.10 + React
- **UI**: React Bootstrap (Bootstrap 5)
- **API Client**: Axios + SWR

## Getting Started

### Prerequisites
- Java 17 or later
- Node.js 18 or later (for frontend development)
- Maven 3.6+

### Running the Backend

```bash
cd backend
mvn spring-boot:run
```

The backend will be available at http://localhost:8080

### Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at http://localhost:3000

## Available URLs

### Frontend (Next.js)
- http://localhost:3000/ - Welcome page
- http://localhost:3000/owners - Find Owners
- http://localhost:3000/owners/[id] - Owner details
- http://localhost:3000/vets.html - Veterinarians list
- http://localhost:3000/vets - XML API (proxies to Spring Boot)
- http://localhost:3000/oups - Error demonstration page

### Backend (Spring Boot)
- http://localhost:8080/api/owners - Owners REST API
- http://localhost:8080/api/vets - Veterinarians REST API
- http://localhost:8080/api/pet-types - Pet Types REST API
- http://localhost:8080/vets - XML response (legacy compatibility)
- http://localhost:8080/actuator - Spring Boot Actuator endpoints

## Development

See [CLAUDE.md](CLAUDE.md) for detailed development instructions including:
- Build commands
- Test execution
- Code formatting
- Database configuration
- Architecture details

## Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Building for Production

### Backend
```bash
cd backend
mvn clean package
java -jar target/spring-petclinic-*.jar
```

### Frontend
```bash
cd frontend
npm run build
npm run start
```

## Database Configuration

By default, the application uses an H2 in-memory database. To use MySQL or PostgreSQL:

```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
# or
mvn spring-boot:run -Dspring-boot.run.profiles=postgres
```

## License

Apache License 2.0 - See [LICENSE.txt](LICENSE.txt)

## Original Project

This is a fork/modification of the original Spring PetClinic:
https://github.com/spring-projects/spring-petclinic
