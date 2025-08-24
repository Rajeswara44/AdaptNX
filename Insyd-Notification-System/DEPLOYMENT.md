# Deployment Guide

## Local Development

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables in `.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/insyd-notifications
   NODE_ENV=development
   ```

4. Start MongoDB locally or use MongoDB Atlas connection string.

5. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. The application will open at `http://localhost:3000`

## Production Deployment

### Backend Deployment (Render/Heroku/Vercel)

1. **Set environment variables**:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   NODE_ENV=production
   ```

2. **Build command**: `npm install`
3. **Start command**: `npm start`

### Frontend Deployment (Vercel/Netlify)

1. **Build command**: `npm run build`
2. **Output directory**: `build`
3. **Environment variable**: 
   ```env
   REACT_APP_API_URL=your_backend_api_url
   ```

### MongoDB Setup
- Use MongoDB Atlas for cloud database
- Or set up MongoDB on your server
- Update `MONGODB_URI` with your connection string

## Docker Deployment (Optional)

### Backend Dockerfile
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Frontend Dockerfile
```dockerfile
FROM node:16-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/insyd-notifications
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

  mongo:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/insyd-notifications
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Testing the Deployment

1. **Health Check**: Visit `/health` endpoint
2. **API Testing**: Use Postman or frontend to test endpoints
3. **Database**: Verify MongoDB connection
4. **Frontend**: Check if it can connect to backend API

## Monitoring

- Check server logs for errors
- Monitor MongoDB connection
- Verify all API endpoints are responsive
- Test notification functionality

## Troubleshooting

### Common Issues
1. **MongoDB Connection Error**: Check connection string and MongoDB status
2. **CORS Issues**: Verify backend CORS configuration
3. **Port Conflicts**: Change ports in environment variables
4. **Build Errors**: Check Node.js version and dependencies

### Logs
- Backend: Check console output or server logs
- Frontend: Browser developer tools console
- Database: MongoDB logs

## Security Considerations

For production deployment:
1. Use HTTPS
2. Implement proper authentication
3. Add rate limiting
4. Use environment variables for secrets
5. Enable CORS for specific domains only
6. Implement input validation
7. Add proper error handling

## Performance Optimization

1. **Database**: Add indexes for frequently queried fields
2. **Caching**: Implement Redis for frequently accessed data
3. **CDN**: Use CDN for frontend assets
4. **Compression**: Enable gzip compression
5. **Monitoring**: Add performance monitoring tools

## Backup Strategy

1. Regular database backups
2. Environment variable backups
3. Code version control (Git)
4. Deployment configuration backups
