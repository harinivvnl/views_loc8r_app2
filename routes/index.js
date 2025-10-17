const express = require('express');
const router = express.Router();
const ctrlLocations = require('../controllers/location');
const ctrlOthers = require('../controllers/others');
const ctrlMain = require('../controllers/main');


// Homepage & Locations
router.get('/', ctrlLocations.homelist);
router.get('/location', ctrlLocations.locationInfo);
router.get('/location/review/new', ctrlLocations.addReview);
router.post('/location/review/new', ctrlLocations.doAddReview);


// Generic Pages
router.get('/about', ctrlOthers.about);


// Auth & Reviews
router.get('/signin', ctrlMain.signin);
router.post('/signin', ctrlMain.doSignin);


router.get('/register', ctrlMain.register);
router.post('/register', ctrlMain.doRegister);


router.get('/review', ctrlMain.review);
router.post('/review', ctrlMain.doReview);


module.exports = router;
