# 🚌 Bus Tracking System

A full-stack web application to track school/college buses in real-time, showing bus locations, estimated arrival times, and alternative routes if a bus is missed.

## Features

- **Real-Time Tracking**: Live bus locations on interactive Leaflet maps
- **User Authentication**: Secure login for students and admins
- **Dashboard**: Overview of total buses, active routes, and late timings
- **Bus Management**: Admin panel to add and manage buses
- **Route Management**: View and manage bus routes with multiple stops
- **ETA Calculation**: Estimated time to reach the next bus stop
- **Missed Bus Logic**: Suggests alternative routes if a bus is missed or running late
- **Feedback System**: Students can submit feedback about the service
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | HTML5, CSS3 (Bootstrap 5), JavaScript (Vanilla) |
| Backend | Node.js, Express.js |
| Database | MongoDB (with Mongoose) |
| Maps | Leaflet.js (Free, Open-Source) |
| Authentication | JWT (JSON Web Tokens), BcryptJS |

## Quick Start (5 Minutes)

### Prerequisites
- **Node.js** v14+ ([Download](https://nodejs.org/))
- **MongoDB** ([Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **VS Code** ([Download](https://code.visualstudio.com/))

### Setup

1. **Extract the project** and open in VS Code

2. **Start MongoDB** (if using local installation):
   ```bash
   mongod
   ```

3. **Start Backend** (in VS Code terminal):
   ```bash
   cd backend
   npm install
   npm start
   ```
   
   Expected output:
   ```
   MongoDB Connected
   Seeding database with demo data...
   ✓ Database seeding completed!
   Server running on port 5000
   ```

4. **Start Frontend** (in new VS Code terminal):
   ```bash
   cd frontend
   ```
   Then right-click `login.html` → **"Open with Live Server"**

5. **Login** with demo credentials:
   - **Admin**: `admin` / `admin123`
   - **Student**: `student` / `student123`

**For detailed setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)**

## Demo Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| Student | `student` | `student123` |

> **Note**: These accounts are automatically created on first run. No manual setup needed!

## Project Structure

```
bus-tracking-system/
├── frontend/                 # Frontend (HTML, CSS, JS)
│   ├── login.html           # Login page
│   ├── dashboard.html       # Main dashboard
│   ├── buses.html           # Bus management
│   ├── routes.html          # Route management
│   ├── tracking.html        # Live tracking map
│   ├── feedback.html        # Feedback page
│   └── js/                  # JavaScript logic
│
├── backend/                  # Backend (Node.js + Express)
│   ├── server.js            # Main server
│   ├── routes/api.js        # API endpoints
│   ├── models/              # Database models
│   ├── controllers/         # Business logic
│   └── middleware/          # JWT authentication
│
├── README.md                # This file
└── SETUP_GUIDE.md          # Detailed setup guide
```

## Key Pages

### 1. **Login Page**
- Secure authentication for students and admins
- Demo credentials displayed on the page
- Register option for new users

### 2. **Dashboard**
- Overview statistics (total buses, routes, late buses)
- Recent bus updates table
- Quick access to all features

### 3. **Live Tracking**
- Interactive map showing all buses
- Real-time location updates (every 10 seconds)
- Bus details panel with ETA and status
- Alternative route suggestions for late buses

### 4. **Bus Management**
- View all buses with status
- Admin can add new buses
- Filter by route or status

### 5. **Route Management**
- View all routes and stops
- Scheduled times for each stop
- Admin can create new routes

### 6. **Feedback**
- Students can submit feedback
- View recent feedback from other users
- Help improve the service

## API Endpoints

### Authentication
```
POST   /api/auth/register      Register new user
POST   /api/auth/login         Login user
```

### Buses
```
GET    /api/buses              Get all buses
GET    /api/buses/:id          Get specific bus
POST   /api/buses              Create new bus (Admin)
PUT    /api/buses/:id/location Update bus location
```

### Routes
```
GET    /api/routes             Get all routes
POST   /api/routes             Create new route (Admin)
```

### Feedback
```
POST   /api/feedback           Submit feedback
GET    /api/feedback           Get all feedback (Admin)
```

## Troubleshooting

### "Invalid credentials" on login
- Ensure MongoDB is running
- Check backend terminal shows "Database seeding completed!"
- Restart backend: `npm start`

### "Error connecting to server"
- Verify backend is running on `http://localhost:5000`
- Check browser console (F12) for errors

### MongoDB Connection Error
- Verify MongoDB is installed and running
- Or use MongoDB Atlas (cloud) instead

### "Cannot find module" error
- Run `npm install` in backend folder
- Delete `node_modules` and try again

**For more help, see [SETUP_GUIDE.md](SETUP_GUIDE.md)**

## Features in Detail

### Real-Time Bus Tracking
- Buses are displayed on an interactive Leaflet map
- Locations update automatically every 10 seconds
- Click on a bus to see detailed information

### ETA & Route Suggestions
- System calculates estimated time to reach next stop
- If a bus is late, suggests alternative routes
- Helps students plan their commute better

### Admin Dashboard
- Add new buses and routes
- Monitor all buses in real-time
- View user feedback
- Manage bus status (on-time, late, out-of-service)

### Student Features
- Track their bus in real-time
- Get ETA for their stop
- Receive alternative route suggestions
- Submit feedback about the service

## Database Models

### User
```javascript
{
  username: String (unique),
  password: String (hashed),
  role: String (admin/student)
}
```

### Bus
```javascript
{
  busNumber: String,
  driverName: String,
  route: ObjectId (ref: Route),
  currentLocation: { lat, lng },
  status: String (on-time/late/out-of-service),
  lastUpdated: Date
}
```

### Route
```javascript
{
  routeName: String,
  stops: [{
    stopName: String,
    lat: Number,
    lng: Number,
    scheduledTime: String
  }]
}
```

### Feedback
```javascript
{
  user: ObjectId (ref: User),
  message: String,
  createdAt: Date
}
```

## Environment Variables

Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bus-tracking
JWT_SECRET=your_super_secret_key_123
```

## Future Enhancements

- Real GPS tracking integration with IoT devices
- SMS/Email notifications for delays
- Mobile app (React Native)
- Advanced analytics and reporting
- Payment integration for bus passes
- Driver mobile app
- Push notifications

## License

This project is open-source and available for educational purposes.

## Support

For issues or questions:
1. Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup instructions
2. Review the Troubleshooting section above
3. Check browser console (F12) for errors
4. Check backend terminal for server errors

---

**Made with ❤️ for students and educational institutions**
