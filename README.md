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
- **Type**: Pure REST API (Thymeleaf removed)
- **Database**: H2 in-memory database
- **API**: RESTful endpoints under `/api/*`
- **XML Support**: Legacy `/vets` endpoint for XML response

### Frontend (Next.js)
- **Port**: 3000 (development)
- **Framework**: Next.js 16.2.10 + React
- **UI**: React Bootstrap (Bootstrap 5)
- **API Client**: Axios for API calls
- **Data Fetching**: SWR for caching and revalidation
- **Form Validation**: React Hook Form + Zod schemas
- **Routing**: Next.js App Router

## Getting Started

### Prerequisites
- Java 17 or later
- Node.js 18 or later
- Maven 3.6+

### Quick Start (Both Servers)

**Start servers:**
```bash
# Windows
start-servers.bat

# Linux/Mac
./start-servers.sh
```

**Stop servers:**
```bash
# Windows
stop-servers.bat

# Linux/Mac
./stop-servers.sh
```

This will start/stop both backend and frontend servers simultaneously.

### Running Servers Individually

**Backend:**
```bash
cd backend
mvn spring-boot:run
```
The backend will be available at http://localhost:8080

**Frontend:**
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

**REST API Endpoints:**
- `GET /api/owners?page={page}&lastName={lastName}` - Search/list owners (paginated)
- `GET /api/owners/{ownerId}` - Get owner details with pets and visits
- `POST /api/owners` - Create new owner
- `PUT /api/owners/{ownerId}` - Update owner
- `GET /api/vets?page={page}` - Get veterinarians (paginated)
- `GET /api/vets/all` - Get all veterinarians
- `GET /api/pet-types` - Get all pet types
- `POST /api/owners/{ownerId}/pets` - Add pet to owner
- `PUT /api/owners/{ownerId}/pets/{petId}` - Update pet
- `POST /api/owners/{ownerId}/pets/{petId}/visits` - Add visit
- `GET /api/oups` - Trigger exception (error demo)

**Legacy Endpoints:**
- `GET /vets` - XML response (for backward compatibility)

**Actuator:**
- `GET /actuator/health` - Health check
- `GET /actuator/*` - Other actuator endpoints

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

## Features

### Backend Features
- ✅ **Pure REST API**: Removed Thymeleaf, MVC controllers, and static resources
- ✅ **Cross-Origin Support**: CORS enabled for http://localhost:3000
- ✅ **XML Support**: Legacy `/vets` endpoint returns XML using JAXB
- ✅ **Validation**: Jakarta Bean Validation for API requests
- ✅ **Error Handling**: Global exception handler with structured error responses
- ✅ **Caching**: Caffeine cache for veterinarians list
- ✅ **H2 Database**: In-memory database for development

### Frontend Features
- ✅ **Modern SPA**: Built with Next.js App Router and React
- ✅ **Responsive UI**: React Bootstrap components
- ✅ **Form Validation**: Client-side validation with Zod schemas
- ✅ **Data Caching**: SWR for automatic revalidation and caching
- ✅ **TypeScript**: Full type safety
- ✅ **URL Compatibility**: Maintains original Spring MVC URL structure
  - `/owners` - Owner search and list
  - `/owners/{id}` - Owner details
  - `/vets.html` - Veterinarians list
  - `/vets` - XML API (proxied to Spring Boot)
- ✅ **Clean Development**: DevTools indicators disabled for distraction-free coding

## Database Configuration

The application uses an H2 in-memory database for development.

- **H2 Console**: http://localhost:8080/h2-console
- **JDBC URL**: Printed at startup (e.g., `jdbc:h2:mem:<uuid>`)
- **Username**: `sa`
- **Password**: (empty)

Database schema is located in `backend/src/main/resources/db/h2/`.

## License

Apache License 2.0 - See [LICENSE.txt](LICENSE.txt)

## Original Project

This is a fork/modification of the original Spring PetClinic:
https://github.com/spring-projects/spring-petclinic
