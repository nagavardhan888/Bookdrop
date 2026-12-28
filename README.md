#  Bookdrop API

A RESTful backend for managing books, built with **TypeScript**, **Express** and **Node.js**. It has JWT authentication, full CRUD for books, and Cloudinary for file and cover image storage.

## Features

- **Books CRUD**: create, read, update and delete books (`POST`, `GET`, `PATCH`, `DELETE`)
- **JWT authentication**: user registration and login
- **Protected routes**: auth middleware guards book write operations
- **Cloudinary integration**: upload and store book covers and files
- **Centralized error handling**: global error handler using `http-errors`
- **CORS**: configurable client origin
- **Code quality**: ESLint, TypeScript, modular folder structure

##  Tech Stack

| Area | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express |
| Language | TypeScript |
| Database | MongoDB (via `dbconnect.ts`) |
| Auth | JSON Web Tokens (JWT) |
| File storage | Cloudinary |
| Linting | ESLint |

##  Project Structure

    project1/
    ├── src/
    │   ├── books/
    │   │   ├── booksController.ts
    │   │   ├── booksModel.ts
    │   │   ├── booksRouter.ts
    │   │   └── booksTypes.ts
    │   ├── users/
    │   │   ├── userController.ts
    │   │   ├── userModel.ts
    │   │   ├── userRouter.ts
    │   │   └── userTypes.ts
    │   ├── middlewares/
    │   │   ├── authenticate.ts
    │   │   └── globalerrorhandler.ts
    │   ├── config/
    │   │   ├── cloudinary.ts
    │   │   ├── config.ts
    │   │   └── dbconnect.ts
    │   ├── index.ts        # Express app setup
    │   └── server.ts       # Server entry point
    ├── .env.example
    ├── eslint.config.js
    ├── package.json
    └── tsconfig.json

## Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB database (local or Atlas)
- A [Cloudinary](https://cloudinary.com) account

### Installation

    git clone https://github.com/nagavardhan888/Bookdrop.git
    cd Bookdrop
    npm install

### Environment variables

Copy `.env.example` to `.env` and fill in your values:

    PORT=3000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    CLIENT_URL=http://localhost:5173
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret

### Run

    npm run dev      # development
    npm run build    # compile TypeScript to dist/
    npm start        # run the compiled build
    npm run lint     # lint the code

## Authentication

Register or log in to get a JWT. Send the token in the `Authorization` header on protected routes:

    Authorization: Bearer <your_token>

##  API Endpoints

Base URL: `http://localhost:5531`

### Users

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/users/register` | Register a new user | No |
| POST | `/api/users/login` | Log in and receive a JWT | No |

### Books

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/books` | Get all books | No |
| GET | `/api/books/:id` | Get a single book | No |
| POST | `/api/books` | Create a book (with cover/file upload) | Yes |
| PATCH | `/api/books/:id` | Update a book | Yes |
| DELETE | `/api/books/:id` | Delete a book | Yes |

### Example requests

Register:

    curl -X POST http://localhost:3000/api/users/register \
      -H "Content-Type: application/json" \
      -d '{"name":"John","email":"john@example.com","password":"secret123"}'

Login:

    curl -X POST http://localhost:3000/api/users/login \
      -H "Content-Type: application/json" \
      -d '{"email":"john@example.com","password":"secret123"}'

Create a book:

    curl -X POST http://localhost:3000/api/books \
      -H "Authorization: Bearer <token>" \
      -F "title=Atomic Habits" \
      -F "author=James Clear" \
      -F "coverImage=@cover.jpg"

##  Error Handling

All errors go through a global error handler and return JSON:

    {
      "message": "Error description",
      "statusCode": 400
    }

## Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push and open a Pull Request
