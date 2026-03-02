# map space

## Project Goal
An web application which can on movement of windows laptop maps the area and there is option to map the area and maintain mapping history ,it should give option to delete previously done mappings to correct right maping.
also it should be able to map multiple areas.This will create benefit to identify a region where someone has put stuff. It should have button to navigate from current position to the desired stuff.
we should be able to mark stuff location. and search stuff based on location of the mapped area or by name.
while mapping area i should be able to see the mapping lines. Once i restart existing mapping and its covering more area then it should change its boundry to the larger boundry.

## Tech Stack

### Backend
- Java 21, Spring Boot 3.x
- Spring Web, Spring Data JPA, Validation
- create db each time on startup if not exists
- postgres (JDBC URL must support `createDatabaseIfNotExist=true`) port 5555 , user root1, password dzee2015$ 
- Maven build

### Frontend
- choose best ui design as i dont know much on this

## Architecture

### Backend packages
- `controller` — REST endpoints
- `service` — business logic
- `repository` — Spring Data JPA repos
- `domain/entity` — JPA entities
- `dto` — request/response DTOs
- `config` — Spring config (WebSocket, CORS, etc.)

### Frontend modules
- `pages` — list mapping areas , add area, edit area boundary,delete last mapped sessions of edit area, delete area
- `components/*` — reusable UI components
- `api` — Axios service layer
- `hooks` — custom React hooks
- `utils` — helpers

