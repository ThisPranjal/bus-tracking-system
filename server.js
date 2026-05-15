const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const apiRoutes = require('./routes/api');
const User = require('./models/User');
const Bus = require('./models/Bus');
const Route = require('./models/Route');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/bus-tracking';
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('MongoDB Connected');
  await seedDatabase();
})
.catch(err => console.log('MongoDB Connection Error:', err));

// Auto-seed database on first run
async function seedDatabase() {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('Database already seeded. Skipping...');
      return;
    }

    console.log('Seeding database with demo data...');

    // Create Admin and Student
    const adminPassword = await bcrypt.hash('admin123', 10);
    const studentPassword = await bcrypt.hash('student123', 10);

    const admin = await User.create({ 
      username: 'admin', 
      email: 'admin@bustrack.com',
      password: adminPassword, 
      fullName: 'Administrator',
      role: 'admin' 
    });
    const student = await User.create({ 
      username: 'student', 
      email: 'student@bustrack.com',
      password: studentPassword, 
      fullName: 'John Doe',
      role: 'student' 
    });
    console.log('✓ Users created: admin, student');

    // Create Routes
    const route1 = await Route.create({
      routeName: 'Route 101 - North Campus',
      stops: [
        { stopName: 'Main Gate', lat: 28.6139, lng: 77.2090, scheduledTime: '08:00 AM' },
        { stopName: 'Library', lat: 28.6150, lng: 77.2100, scheduledTime: '08:15 AM' },
        { stopName: 'Hostel A', lat: 28.6170, lng: 77.2120, scheduledTime: '08:30 AM' }
      ]
    });

    const route2 = await Route.create({
      routeName: 'Route 202 - South Campus',
      stops: [
        { stopName: 'City Center', lat: 28.6200, lng: 77.2200, scheduledTime: '09:00 AM' },
        { stopName: 'Science Block', lat: 28.6220, lng: 77.2220, scheduledTime: '09:15 AM' }
      ]
    });
    console.log('✓ Routes created: Route 101, Route 202');

    // Create Buses
    await Bus.create({
      busNumber: 'B001',
      driverName: 'John Doe',
      route: route1._id,
      currentLocation: { lat: 28.6139, lng: 77.2090 },
      status: 'on-time'
    });

    await Bus.create({
      busNumber: 'B002',
      driverName: 'Jane Smith',
      route: route2._id,
      currentLocation: { lat: 28.6200, lng: 77.2200 },
      status: 'late'
    });
    console.log('✓ Buses created: B001, B002');
    console.log('✓ Database seeding completed!');
  } catch (err) {
    console.error('Seeding error:', err.message);
  }
}

// Routes
app.use('/api', apiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
