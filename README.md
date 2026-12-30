# PetClinic: Quarkus Backend + Next.js Frontend

A version of the Spring PetClinic sample application with the backend migrated from Spring Boot to **Quarkus**, and a separate Next.js/React SPA frontend.

The REST API stays compatible with the original Spring Boot backend, so the frontend works unchanged.

## Project Structure

```
spring-petclinic-to-quarkus/
├── backend/                  # Quarkus REST API
│   ├── src/
│   ├── pom.xml
│   └── mvnw / mvnw.cmd       # Maven Wrapper
├── frontend/                 # Next.js/React SPA
│   ├── src/
│   └── package.json
├── start-servers.(sh|bat)    # Start backend + frontend
├── stop-servers.(sh|bat)     # Stop backend + frontend
├── MIGRATION_TEST_REPORT.md  # Spring Boot → Quarkus migration report
├── TEST_RESULTS.md           # Migration test results
├── CLAUDE.md                 # Development guide for Claude Code
└── README.md
```

## Architecture

### Backend (Quarkus)
- **Port**: 8080
- **Framework**: Quarkus 4.0.2.1 (Java 21 bytecode; Java 25 recommended at runtime)
- **REST**: Jakarta REST (Quarkus REST, formerly RESTEasy Reactive) with Jackson (JSON) and JAXB (XML)
- **Persistence**: Hibernate ORM 8 with Panache (repository pattern)
- **Database**: H2 in-memory database, seeded from `data.sql`
- **API**: RESTful endpoints under `/api/*`, plus the legacy `/vets` XML endpoint

### Frontend (Next.js)
- **Port**: 3000 (development)
- **Framework**: Next.js 16 (App Router) + React 19
- **UI**: React Bootstrap (Bootstrap 5)
- **API Client**: Axios; `/api/*` is proxied to the backend through Next.js rewrites
- **Data Fetching**: SWR
- **Form Validation**: React Hook Form + Zod schemas

## Getting Started

### Prerequisites
- Java 21 or later, Java 25 recommended (set `JAVA_HOME` to a valid JDK)
- Node.js 20.9 or later
- Maven 3.9+ (or use the bundled Maven Wrapper)

### Quick Start (Both Servers)

```bash
# Windows
start-servers.bat
stop-servers.bat

# Linux/Mac/Git Bash
./start-servers.sh
./stop-servers.sh
```

The start scripts run `mvn quarkus:dev` (backend) and `npm run dev` (frontend). Run `npm install` in `frontend/` once before the first start.

### Running Servers Individually

**Backend (dev mode with live reload):**
```bash
cd backend
./mvnw quarkus:dev        # Windows: mvnw.cmd quarkus:dev
```
- API: http://localhost:8080
- Quarkus Dev UI: http://localhost:8080/q/dev/

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```
- App: http://localhost:3000

The frontend proxies `/api/*` to `http://localhost:8080`. Set the `BACKEND_URL` environment variable to point to a different backend.

> **Note (Windows + Git Bash):** `./mvnw` needs the `unzip` command. Without it, the wrapper downloads the `.tar.gz` distribution and fails the SHA-256 check (`Failed to validate Maven distribution SHA-256`). In that case, use `mvnw.cmd` or an installed `mvn` instead.

## Available URLs

### Frontend (Next.js)
- http://localhost:3000/ - Welcome page
- http://localhost:3000/owners - Find owners
- http://localhost:3000/owners/new - Add owner
- http://localhost:3000/owners/[id] - Owner details
- http://localhost:3000/vets.html - Veterinarians list
- http://localhost:3000/vets - Veterinarians XML (proxied to the backend)
- http://localhost:3000/oups - Error demonstration page

### Backend (Quarkus)

**REST API Endpoints:**
- `GET /api/owners?page={page}&lastName={lastName}` - Search/list owners (paginated, 1-based, 5 per page)
- `GET /api/owners/{ownerId}` - Get owner details with pets and visits
- `POST /api/owners` - Create owner
- `PUT /api/owners/{ownerId}` - Update owner
- `DELETE /api/owners/{ownerId}` - Delete owner
- `GET /api/owners/{ownerId}/pets/{petId}` - Get pet
- `POST /api/owners/{ownerId}/pets` - Add pet to owner
- `PUT /api/owners/{ownerId}/pets/{petId}` - Update pet
- `DELETE /api/owners/{ownerId}/pets/{petId}` - Delete pet
- `GET /api/owners/{ownerId}/pets/{petId}/visits` - List visits
- `POST /api/owners/{ownerId}/pets/{petId}/visits` - Add visit (date must be after today)
- `GET /api/vets?page={page}` - Get veterinarians (paginated)
- `GET /api/vets/all` - Get all veterinarians
- `GET /api/pet-types` - Get all pet types
- `GET /api/oups` - Trigger an exception (error demo)

**Legacy Endpoint:**
- `GET /vets` - Veterinarians as XML

**Health and Metrics** (replacing Spring Boot Actuator):
- `GET /q/health` - Health check (`/q/health/live`, `/q/health/ready`)
- `GET /q/metrics` - Prometheus metrics

## Testing

```bash
cd backend
./mvnw test                                   # all tests
./mvnw test -Dtest=OwnerResourceTest          # single class
```

Tests are `@QuarkusTest` + REST Assured tests and run against the seeded H2 database.

The frontend has no automated tests. Check it with:
```bash
cd frontend
npm run lint
npx tsc --noEmit
```

## Building for Production

### Backend
```bash
cd backend
./mvnw package
java -jar target/quarkus-app/quarkus-run.jar
```

Native executable (requires GraalVM, or add `-Dquarkus.native.container-build=true`):
```bash
./mvnw package -Dnative
```

Dockerfiles for JVM and native images are in `backend/src/main/docker/`. See [backend/README.md](backend/README.md) for details.

### Frontend
```bash
cd frontend
npm run build
npm run start
```

## Database

The application uses an H2 in-memory database (`jdbc:h2:mem:petclinic`, user `sa`, empty password).

- The schema is generated by Hibernate at startup (`drop-and-create`).
- Seed data is loaded from `backend/src/main/resources/data.sql` (`quarkus.hibernate-orm.data-management.*`), in all profiles including prod.
- Data is reset on every restart.

`backend/src/main/resources/db/h2/` is left over from the Spring Boot version and is not used.

## Development

See [CLAUDE.md](CLAUDE.md) for architecture details and development notes.

## License

Apache License 2.0 - See [LICENSE.txt](LICENSE.txt)

## Original Project

Based on the original Spring PetClinic:
https://github.com/spring-projects/spring-petclinic
