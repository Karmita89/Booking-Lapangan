# Sports Field Booking System

A simple and scalable web application for booking sports fields.

## Features
- User authentication (JWT)
- Field management (admin)
- Booking system with availability check
- Booking history
- Search/filter fields
- Docker containerization with load balancing

## Tech Stack
- Frontend: React
- Backend: Node.js + Express
- Database: PostgreSQL
- Containerization: Docker + Docker Compose
- Load Balancer: Nginx

## Project Structure
```
booking-lapangan/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   └── ...
│   ├── Dockerfile
│   └── package.json
├── backend/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── Dockerfile
│   └── package.json
├── nginx/
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
└── schema.sql
```

## How to Run

1. Ensure Docker and Docker Compose are installed.

2. Clone or navigate to the project directory.

3. Run the application:
   ```
   docker-compose up --build
   ```

4. Access the application at http://localhost:8080

5. For development, you can access backend APIs at http://localhost:3001 and http://localhost:3002

## Load Balancing Explanation

Load balancing distributes incoming traffic across multiple backend instances to ensure high availability and scalability.

- **Nginx** acts as the load balancer, receiving requests on port 8080.
- It proxies API requests (/api) to the backend upstream group, which includes backend1 (port 3001) and backend2 (port 3002).
- Requests are distributed using round-robin by default.
- Frontend requests are served directly by the frontend container.
- This setup allows horizontal scaling: you can add more backend instances by modifying docker-compose.yml and nginx.conf.

## Connecting to PostgreSQL with Navicat

1. Open Navicat and create a new PostgreSQL connection.

2. Connection Details:
   - Host: localhost
   - Port: 5432
   - Database: sports_booking
   - Username: postgres
   - Password: password

3. Test the connection and save.

4. You can now view and manage the database tables (users, fields, bookings).

## Sample Credentials
- Admin: admin@example.com / admin123
- User: john@example.com / user123

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/fields
- POST /api/fields (admin)
- POST /api/bookings
- GET /api/bookings
- GET /api/bookings/availability/:fieldId/:date