# Admin Dashboard Frontend

A modern React-based frontend for the admin dashboard application built with Material-UI components.

## Features

- **Modern UI/UX**: Clean, responsive design with Material-UI components
- **Authentication**: Secure login/logout with JWT tokens
- **Dashboard Analytics**: Real-time statistics and charts
- **User Management**: CRUD operations for user accounts
- **Role-based Access**: Different interfaces for admin, moderator, and user roles
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Updates**: Live data updates using React Query
- **Charts & Graphs**: Beautiful data visualizations with Recharts

## Technology Stack

- **React 18** - Modern React with hooks and functional components
- **Material-UI (MUI)** - Comprehensive React component library
- **React Router DOM** - Client-side routing
- **React Query** - Data fetching and caching
- **React Hook Form** - Form handling and validation
- **Recharts** - Chart and graph library
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Beautiful toast notifications

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on port 5000

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory (optional):
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
frontend/
├── public/
│   ├── index.html          # HTML template
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/         # Reusable components
│   │   ├── common/         # Common UI components
│   │   ├── dashboard/      # Dashboard-specific components
│   │   └── users/          # User management components
│   ├── contexts/           # React contexts
│   ├── pages/              # Page components
│   ├── services/           # API service layers
│   ├── styles/             # CSS and styling
│   ├── utils/              # Utility functions
│   ├── App.js              # Main app component
│   └── index.js            # App entry point
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Key Features

### Authentication
- JWT-based authentication
- Automatic token refresh
- Protected routes based on user roles
- Secure logout with token cleanup

### Dashboard
- Real-time statistics cards
- Interactive charts and graphs
- User growth analytics
- System health monitoring
- Recent activity tracking

### User Management
- User CRUD operations (Create, Read, Update, Delete)
- Advanced filtering and search
- Pagination for large datasets
- Role and status management
- Bulk operations support

### Responsive Design
- Mobile-first approach
- Adaptive layouts for different screen sizes
- Touch-friendly interface
- Optimized performance on all devices

## User Roles

### Admin
- Full access to all features
- User management capabilities
- System settings access
- All dashboard analytics

### Moderator
- User viewing and basic management
- Dashboard analytics access
- Limited administrative features

### User
- Personal profile management
- Basic dashboard access
- Read-only access to most features

## API Integration

The frontend communicates with the backend API through:

- **Authentication Service**: Login, logout, profile management
- **Users Service**: User CRUD operations and statistics
- **Dashboard Service**: Analytics and system health data

## Styling and Theming

- Material-UI theme customization
- Consistent color palette and typography
- CSS-in-JS styling approach
- Responsive breakpoints and utilities
- Dark/light mode support (configurable)

## Performance Optimization

- Code splitting with React.lazy()
- Memoization of expensive components
- Optimized bundle size
- Efficient data fetching with React Query
- Image optimization and lazy loading

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development Guidelines

### Component Structure
- Use functional components with hooks
- Implement proper prop types validation
- Follow Material-UI design principles
- Maintain consistent file naming conventions

### State Management
- Use React Context for global state
- React Query for server state
- Local state with useState/useReducer
- Avoid prop drilling with context

### Code Quality
- ESLint configuration for code standards
- Prettier for code formatting
- Consistent import ordering
- Meaningful component and variable names

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Troubleshooting

### Common Issues

**Build Fails**
- Check Node.js version (v14+)
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

**API Connection Issues**
- Verify backend is running on port 5000
- Check CORS configuration in backend
- Verify API_URL in environment variables

**Authentication Problems**
- Clear browser localStorage
- Check JWT token expiration
- Verify backend authentication endpoints

## License

This project is licensed under the MIT License.
