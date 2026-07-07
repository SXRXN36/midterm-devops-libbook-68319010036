\# LibBook - Library Management System



ระบบจัดการห้องสมุดออนไลน์ พัฒนาด้วยเทคโนโลยี Backend API, Frontend Web และ Docker Container



\## Project Structure

midterm-devops-libbook-68319010036

│

├── backend

│ ├── index.js

│ ├── db.js

│ ├── Dockerfile

│ └── package.json

│

├── frontend

│ ├── index.html

│ └── Dockerfile

│

├── database.sql

├── docker-compose.yml

├── docker-compose.prod.yml

└── .github

└── workflows

└── ci.yml





\---



\## Technologies



\### Backend

\- Node.js

\- Express.js

\- PostgreSQL



\### Frontend

\- HTML

\- CSS

\- JavaScript

\- Nginx



\### DevOps

\- Docker

\- Docker Compose

\- GitHub Actions

\- Docker Hub



\---



\## Database



Database name:





libbook





Table:





books





\---



\## API Endpoint



\### Health Check





GET /health





Example response:



```json

{

&#x20; "status": "ok",

&#x20; "version": "1.0.0"

}

Get all books

GET /api/books

Get book by id

GET /api/books/:id

Create book

POST /api/books



Example:



{

&#x20; "isbn":"9786161234567",

&#x20; "title":"Node.js Programming",

&#x20; "author":"Sirinphon",

&#x20; "category":"Programming",

&#x20; "year":2025,

&#x20; "status":"พร้อมให้ยืม"

}

Update book

PUT /api/books/:id

Delete book

DELETE /api/books/:id

Run Development



Start services:



docker compose up --build



Frontend:



http://localhost:8080



Backend:



http://localhost:3000



Database:



localhost:5432

Docker Hub Images



Backend:



sxrxn36/libbook-api:v1.0.0



Frontend:



sxrx36/libbook-web:v1.0.0

CI/CD



GitHub Actions workflow:



CI - libbook



Pipeline:



Checkout source code

Login Docker Hub

Build Backend Image

Build Frontend Image

Push Docker Images

Version

v1.0.0



\---



\*\*หมายเหตุ:\*\* ใน README มี typo ตรง Docker Hub Frontend ให้แก้เป็น:





sxrxn36/libbook-web:v1.0.0





(ไม่ใช่ `sxrx36`)



\---



หลังใส่ README แล้วทำ:



```powershell

git add .

