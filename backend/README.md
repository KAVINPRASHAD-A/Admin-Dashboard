# Admin Dashboard Backend

A robust Node.js backend API for the admin dashboard application.

## Features

- User authentication and authorization
- Role-based access control (Admin, Moderator, User)
- User management (CRUD operations)
- Dashboard analytics and statistics
- Security middleware (helmet, rate limiting)
- Input validation and sanitization
- JWT-based authentication
- MongoDB integration with Mongoose

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and configure your environment variables:
   ```env
   MONGODB_URI=mongodb://localhost:27017/admin_dashboard
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

4. Start the server:
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)
- `PUT /api/auth/profile` - Update user profile (Protected)
- `PUT /api/auth/change-password` - Change password (Protected)

### Users Management
- `GET /api/users` - Get all users with pagination (Moderator/Admin)
- `GET /api/users/stats` - Get user statistics (Moderator/Admin)
- `GET /api/users/:id` - Get user by ID (Moderator/Admin)
- `POST /api/users` - Create new user (Admin)
- `PUT /api/users/:id` - Update user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics (Moderator/Admin)
- `GET /api/dashboard/analytics` - Get analytics data (Moderator/Admin)
- `GET /api/dashboard/health` - Get system health metrics (Moderator/Admin)

### System
- `GET /api/health` - Health check endpoint

## User Roles

- **Admin**: Full access to all features
- **Moderator**: Can view and manage users, access dashboard
- **User**: Basic access, can only manage own profile

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting
- CORS protection
- Helmet security headers
- Role-based access control

## Project Structure

```
backend/
├── src/
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Custom middleware
│   ├── models/         # MongoDB models
│   ├── routes/         # Route definitions
│   ├── config/         # Configuration files
│   └── utils/          # Utility functions
├── uploads/            # File uploads directory
├── server.js           # Main server file
├── package.json        # Dependencies and scripts
└── .env               # Environment variables
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/admin_dashboard |
| JWT_SECRET | Secret key for JWT tokens | - |
| JWT_EXPIRE | JWT token expiration | 7d |
| PORT | Server port | 5000 |
| NODE_ENV | Environment mode | development |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:3000 |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
