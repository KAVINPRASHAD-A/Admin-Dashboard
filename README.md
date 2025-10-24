# Admin Dashboard - Full Stack Application

A complete admin dashboard solution built with Node.js backend and React frontend, featuring user management, analytics, and real-time monitoring capabilities.

## 🚀 Features

### Backend (Node.js + Express + MongoDB)
- **Authentication & Authorization**: JWT-based auth with role-based access control
- **User Management**: Complete CRUD operations for users
- **Security**: Helmet, CORS, rate limiting, input validation
- **Database**: MongoDB with Mongoose ODM
- **API**: RESTful API with comprehensive error handling
- **Monitoring**: System health and analytics endpoints

### Frontend (React + Material-UI)
- **Modern UI**: Clean, responsive design with Material-UI components
- **Real-time Dashboard**: Live statistics, charts, and system monitoring
- **User Management Interface**: Advanced filtering, search, and pagination
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Charts & Analytics**: Beautiful data visualizations with Recharts
- **Form Handling**: React Hook Form with validation

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Helmet, CORS, bcryptjs, express-rate-limit
- **Validation**: express-validator
- **File Upload**: Multer
- **Logging**: Morgan

### Frontend
- **Framework**: React 18
- **UI Library**: Material-UI (MUI)
- **Routing**: React Router DOM
- **State Management**: React Query + Context API
- **Forms**: React Hook Form
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or cloud instance)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone and Setup

```bash
# Extract the zip file and navigate to the project
cd admin-dashboard
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (already included)
# Edit the .env file with your MongoDB URI and JWT secret

# Start the backend server
npm run dev
```

The backend will be running on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start
```

The frontend will be running on `http://localhost:3000`

### 4. Create Admin User

You can register an admin user through the API or directly in MongoDB:

```bash
# Using curl (replace with your actual values)
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@admin.com",
    "password": "password123",
    "role": "admin"
  }'
```

## 📁 Project Structure

```
admin-dashboard/
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Custom middleware
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── config/         # Configuration files
│   │   └── utils/          # Utility functions
│   ├── uploads/            # File uploads
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── .env               # Environment variables
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── contexts/       # React contexts
│   │   └── styles/         # CSS files
│   ├── public/            # Static files
│   └── package.json       # Frontend dependencies
└── README.md              # This file
```

## 🔐 User Roles & Permissions

### Admin
- Full system access
- User management (create, read, update, delete)
- System settings and configuration
- All dashboard analytics and reports

### Moderator
- User viewing and limited management
- Dashboard analytics access
- Content moderation capabilities

### User
- Personal profile management
- Basic dashboard access
- Read-only access to permitted features

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### User Management
- `GET /api/users` - Get all users (paginated)
- `GET /api/users/stats` - Get user statistics
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Dashboard
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/analytics` - Analytics data
- `GET /api/dashboard/health` - System health metrics

## 🔧 Configuration

### Backend Configuration (.env)
```env
MONGODB_URI=mongodb://localhost:27017/admin_dashboard
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration
The frontend automatically connects to the backend at `http://localhost:5000`. You can override this by creating a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🛡️ Security Features

- **Authentication**: JWT-based authentication
- **Authorization**: Role-based access control
- **Password Security**: bcrypt hashing
- **Rate Limiting**: API request limiting
- **Input Validation**: Comprehensive input sanitization
- **CORS Protection**: Cross-origin request security
- **Security Headers**: Helmet.js security headers
- **SQL Injection Prevention**: MongoDB injection protection

## 📊 Dashboard Features

### Overview Cards
- Total users count
- Active users
- New users today
- Growth rate percentage

### Charts & Analytics
- User growth over time (line chart)
- Activity overview (area chart)
- Real-time system health monitoring
- Recent users list

### User Management
- Advanced search and filtering
- Pagination for large datasets
- Role and status management
- Bulk operations
- User creation and editing forms

## 🔄 Real-time Features

- Live dashboard updates (30-second intervals)
- System health monitoring
- Real-time user statistics
- Activity tracking and reporting

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (320px - 767px)

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables for production
3. Deploy to platforms like Heroku, DigitalOcean, or AWS
4. Set up SSL certificates for HTTPS

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy to platforms like Netlify, Vercel, or AWS S3
3. Configure API URL for production environment

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Development Guidelines

### Code Style
- Use ESLint and Prettier for consistent formatting
- Follow RESTful API design principles
- Implement proper error handling
- Write meaningful commit messages
- Add comments for complex logic

### Best Practices
- Validate all inputs on both client and server
- Implement proper error boundaries in React
- Use React Query for efficient data fetching
- Follow Material-UI design principles
- Implement proper logging for debugging

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Failed**
- Ensure MongoDB is running
- Check connection string in .env file
- Verify network connectivity

**Frontend Can't Connect to Backend**
- Verify backend is running on port 5000
- Check CORS configuration
- Ensure API URL is correct

**Authentication Issues**
- Clear browser localStorage
- Check JWT secret configuration
- Verify token expiration settings

**Build Errors**
- Update Node.js to latest LTS version
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Material-UI for the excellent React components
- MongoDB for the flexible database solution
- React Query for efficient data management
- All the open-source contributors who made this possible

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the individual README files in backend/ and frontend/
3. Create an issue in the repository
4. Contact the development team

---

**Happy Coding! 🎉**
