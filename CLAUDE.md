# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a modernized version of the Spring PetClinic sample application with a separated frontend and backend:

- **Backend** (`backend/`): Spring Boot 4.1.0 pure REST API (Thymeleaf removed)
- **Frontend** (`frontend/`): Next.js 16.2.10 + React SPA with React Bootstrap

The project demonstrates a modern full-stack architecture with:
- Pure RESTful API backend (no MVC controllers or Thymeleaf)
- Modern SPA frontend with Next.js App Router
- Full separation of concerns between frontend and backend
- Backward-compatible URLs (maintains original Spring MVC URL structure)

## Build and Run Commands

### Backend (Spring Boot)

**Build the backend:**
```bash
cd backend
mvn clean package
```

**Run the backend:**
```bash
cd backend
mvn spring-boot:run
```
The backend will be available at http://localhost:8080/

**Run with specific database profile:**
```bash
cd backend
# MySQL
mvn spring-boot:run -Dspring-boot.run.profiles=mysql

# PostgreSQL
mvn spring-boot:run -Dspring-boot.run.profiles=postgres
```

**Run backend tests:**
```bash
cd backend
mvn test
```

**Run a single test class:**
```bash
cd backend
mvn test -Dtest=OwnerControllerTests
```

**Run a single test method:**
```bash
cd backend
mvn test -Dtest=OwnerControllerTests#testMethod
```

**Code formatting and validation:**
```bash
cd backend
# Validate Spring Java formatting
mvn spring-javaformat:validate

# Apply Spring Java formatting
mvn spring-javaformat:apply

# Run checkstyle
mvn checkstyle:check
```

### Frontend (Next.js)

**Install dependencies:**
```bash
cd frontend
npm install
```

**Run development server:**
```bash
cd frontend
npm run dev
```
The frontend will be available at http://localhost:3000/

**Build for production:**
```bash
cd frontend
npm run build
npm run start
```

**Run frontend tests:**
```bash
cd frontend
npm test
```

**Type checking:**
```bash
cd frontend
npm run typecheck
```

### Backend Container Image

**Build container image:**
```bash
cd backend
mvn spring-boot:build-image
docker run -p 8080:8080 docker.io/library/spring-petclinic:latest
```

### Database Containers

**Start database containers:**
```bash
cd backend
# MySQL
docker compose up mysql

# PostgreSQL
docker compose up postgres
```

## Architecture

### Backend Package Structure (`backend/src/main/java`)

The backend is a pure REST API (Thymeleaf and MVC controllers removed):

- **`org.springframework.samples.petclinic`** - Root package with main application class
  - **`api`** - REST API controllers and DTOs
    - Controllers: `OwnerApiController`, `VetApiController`, `PetApiController`, `VisitApiController`, `PetTypeApiController`, `OupsApiController`, `VetsXmlController`
    - DTOs: `OwnerDto`, `VetDto`, `PetDto`, `VisitDto`, `PetTypeDto`, `PagedResponse`
    - Exception handling: `ApiExceptionHandler`
  - **`model`** - Base entity classes (`BaseEntity`, `NamedEntity`, `Person`)
  - **`owner`** - Owner domain: entities (`Owner`, `Pet`, `Visit`, `PetType`), repositories, validators
  - **`vet`** - Veterinarian domain: entities (`Vet`, `Specialty`, `Vets`), repository
  - **`system`** - System-level components: cache configuration, web configuration

**Note:** All Thymeleaf templates, MVC controllers, static resources (CSS, fonts, images), and related dependencies have been removed.

### Frontend Structure (`frontend/src`)

- **`app/`** - Next.js App Router pages
  - **`owners/`** - Owner-related pages (list, details, edit)
  - **`vets.html/`** - Veterinarians list page
  - **`vets/`** - XML API route handler (proxies to Spring Boot)
  - **`oups/`** - Error demonstration page
- **`components/`** - Reusable React components
  - **`layout/`** - Navbar, Footer
  - **`owners/`** - Owner-specific components
  - **`vets/`** - Vet-specific components
- **`lib/`** - Utilities and API clients
  - **`api/`** - Axios-based API clients
  - **`hooks/`** - Custom React hooks (SWR)
  - **`schemas/`** - Zod validation schemas
  - **`types/`** - TypeScript type definitions

### Key Architectural Patterns

**Backend (Spring Boot):**
- **Repository Pattern**: Spring Data JPA repositories with method name conventions
  - Example: `OwnerRepository.findByLastNameStartingWith(String lastName, Pageable pageable)`
- **RESTful API**: All controllers use `@RestController` and return JSON/XML
- **CORS Support**: Configured for http://localhost:3000
- **DTO Pattern**: Separate DTOs for API responses to decouple from entities
- **Global Exception Handling**: `@RestControllerAdvice` for consistent error responses
- **Entity Inheritance**: 
  - `BaseEntity` (id) → `NamedEntity` (name) → specific entities
  - `Person` (extends `BaseEntity`) → `Owner`, `Vet`
- **Caching**: Caffeine cache for veterinarians list
- **Validation**: Jakarta Bean Validation + custom validators (e.g., `PetValidator`)

**Frontend (Next.js):**
- **App Router**: File-based routing with `app/` directory
- **Server Components**: Default to server components, opt-in to client components with `'use client'`
- **API Integration**: Axios clients in `lib/api/` for backend communication
- **Data Fetching**: SWR for client-side caching and revalidation
- **Form Management**: React Hook Form + Zod schemas for validation
- **Type Safety**: Full TypeScript with interfaces matching backend DTOs
- **Route Handlers**: Custom route handlers for proxying (e.g., `/vets` → Spring Boot)

## Database Configuration

**Default**: H2 in-memory database (for development)
- H2 console: http://localhost:8080/h2-console
- JDBC URL is printed at startup: `jdbc:h2:mem:<uuid>`

**Profiles**: Switch databases using Spring profiles (`spring.profiles.active`):
- `mysql` - MySQL database
- `postgres` - PostgreSQL database

Database schemas are in `backend/src/main/resources/db/{h2,mysql,postgres}/`.

## Important URLs

### Development
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api
- Backend Actuator: http://localhost:8080/actuator
- H2 Console: http://localhost:8080/h2-console (when H2 profile is active)

### Frontend Pages
- `/` - Welcome page
- `/owners` - Find/list owners with search
- `/owners/new` - Add new owner
- `/owners/{id}` - Owner details
- `/owners/{id}/edit` - Edit owner
- `/owners/{id}/pets/new` - Add pet
- `/owners/{id}/pets/{petId}/edit` - Edit pet
- `/owners/{id}/pets/{petId}/visits/new` - Add visit
- `/vets.html` - Veterinarians list (SPA page)
- `/vets` - Veterinarians XML (proxied to Spring Boot)
- `/oups` - Error demonstration

### Backend API Endpoints
- `GET /api/owners?page={page}&lastName={lastName}` - Search owners
- `GET /api/owners/{id}` - Get owner with pets and visits
- `POST /api/owners` - Create owner
- `PUT /api/owners/{id}` - Update owner
- `GET /api/vets?page={page}` - Get vets (paginated)
- `GET /api/vets/all` - Get all vets
- `GET /api/pet-types` - Get pet types
- `POST /api/owners/{ownerId}/pets` - Add pet
- `PUT /api/owners/{ownerId}/pets/{petId}` - Update pet
- `POST /api/owners/{ownerId}/pets/{petId}/visits` - Add visit
- `GET /vets` - Legacy XML endpoint

## Testing

### Test Application Entry Points

For rapid development feedback, run these main classes:

- **`PetClinicIntegrationTests.main()`** - Uses H2 database with Spring Boot DevTools
- **`MysqlTestApplication.main()`** - Uses MySQL via Testcontainers
- **`PostgresIntegrationTests`** - Uses PostgreSQL via Docker Compose

These classes serve dual purposes: runnable applications for development AND integration tests.

### Test Types

- **Controller tests** (`*ControllerTests`) - Use `@WebMvcTest` for slice testing
- **Integration tests** (`*IntegrationTests`) - Use `@SpringBootTest` with full context
- **Service tests** - Located in `src/test/java/.../service/`
- **Validation tests** - Test Jakarta Bean Validation and custom validators

## Code Style

This project follows Spring Framework code conventions:

- **Formatting**: Uses `spring-javaformat-maven-plugin` - run `./mvnw spring-javaformat:apply` before commits
- **Checkstyle**: Enforced via `maven-checkstyle-plugin` including nohttp validation
- **License headers**: All source files must include Apache License 2.0 header
- **Commits**: Must include `Signed-off-by` trailer (DCO requirement)

## Native Image Support

The project includes GraalVM Native Image support via:
- `native-maven-plugin` in pom.xml
- `PetClinicRuntimeHints` for runtime reflection hints
- Build: `./mvnw -Pnative native:compile`

## Actuator Endpoints

Spring Boot Actuator is enabled with all endpoints exposed (development only).
Access at: http://localhost:8080/actuator/

**Note**: In production, restrict `management.endpoints.web.exposure.include`
