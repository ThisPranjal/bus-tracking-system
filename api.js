const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const userController = require('../controllers/userController');
const busController = require('../controllers/busController');
const routeController = require('../controllers/routeController');
const feedbackController = require('../controllers/feedbackController');
const auth = require('../middleware/auth');

// Auth
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// User Profile
router.get('/user/profile', auth, userController.getProfile);
router.put('/user/profile', auth, userController.updateProfile);
router.put('/user/change-password', auth, userController.changePassword);

// Buses
router.get('/buses', busController.getAllBuses);
router.get('/buses/:id', busController.getBusById);
router.post('/buses', auth, busController.createBus);
router.put('/buses/:id', auth, busController.updateBus);
router.put('/buses/:id/location', auth, busController.updateBusLocation);
router.delete('/buses/:id', auth, busController.deleteBus);

// Routes
router.get('/routes', routeController.getAllRoutes);
router.get('/routes/:id', routeController.getRouteById);
router.post('/routes', auth, routeController.createRoute);
router.put('/routes/:id', auth, routeController.updateRoute);
router.delete('/routes/:id', auth, routeController.deleteRoute);

// Feedback
router.post('/feedback', auth, feedbackController.submitFeedback);
router.get('/feedback', auth, feedbackController.getAllFeedback);

module.exports = router;
