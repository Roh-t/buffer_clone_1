# Auth API Documentation (Sprint 1)


## Register
POST /auth/register
Body:
{
"name": "Rohit",
"email": "rohit@example.com",
"password": "123456"
}
Response 201:
{
"message": "User created",
"user": { "id": "...", "email": "...", "name": "..." },
"token": "..."
}


## Login
POST /auth/login
Body:
{
"email": "rohit@example.com",
"password": "123456"
}
Response 200:
{
"message": "Login successful",
"token": "...",
"user": { "id": "..." }
}


## Me
GET /auth/me
Headers:
Authorization: Bearer <token>
Response 200:
{ "user": { "id": "...", "email": "...", "name": "..." } }