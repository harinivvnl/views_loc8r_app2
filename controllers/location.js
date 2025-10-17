// Homepage (list of locations)
const homelist = (req, res) => {
  res.render('index', {
    title: 'Loc8r - Find places to eat and work with wifi in Hyderabad',
    pageHeader: {
      title: 'Loc8r',
      strapline: 'Find places to eat and work with wifi near you!'
    },
    locations: [
      {
        name: 'Biryani House',
        address: '12 RTC Cross Road, Hyderabad',
        rating: 5,
        facilities: ['Food', 'Wifi', 'Outdoor seating'],
        distance: '500m'
      },
      {
        name: 'Cafe Coffee Day',
        address: '45 MG Road, Hyderabad',
        rating: 4,
        facilities: ['Coffee', 'Wifi', 'Snacks'],
        distance: '1km'
      },
      {
        name: 'Paradise Biryani',
        address: '6-3-655, Secunderabad',
        rating: 4,
        facilities: ['Food', 'Wifi', 'Family seating'],
        distance: '1.5km'
      },
      {
        name: 'Chutneys Restaurant',
        address: 'Road No 10, Banjara Hills',
        rating: 5,
        facilities: ['South Indian', 'Wifi', 'Vegetarian'],
        distance: '2km'
      },
      {
        name: 'Ohri’s Tansen',
        address: 'Hyderabad, Necklace Road',
        rating: 4,
        facilities: ['Buffet', 'Wifi', 'Live music'],
        distance: '2.5km'
      },
      {
        name: 'Eat India Company',
        address: 'Kukatpally, Hyderabad',
        rating: 3,
        facilities: ['Fast Food', 'Wifi', 'Casual dining'],
        distance: '3km'
      }
    ]
  });
};


// Location details
const locationInfo = (req, res) => {
  res.render('location-info', {
    title: 'Biryani House',
    location: {
      name: 'Biryani House',
      address: '12 RTC Cross Road, Hyderabad',
      rating: 5,
      facilities: ['Food', 'Wifi', 'Outdoor seating'],
      openingTimes: [
        { days: 'Monday - Friday', opening: '11:00am', closing: '11:00pm', closed: false },
        { days: 'Saturday', opening: '12:00pm', closing: '11:00pm', closed: false },
        { days: 'Sunday', closed: true }
      ],
      reviews: [
        { author: 'Avinash', rating: 5, timestamp: '10 Aug 2025', reviewText: 'Amazing biryani and great ambiance!' },
        { author: 'Tanish', rating: 4, timestamp: '12 Aug 2025', reviewText: 'Good food but a bit crowded.' }
      ]
    }
  });
};


// Review form
const addReview = (req, res) => {
  res.render('locations-review-form', {
    title: 'Review Biryani House',
    location: { name: 'Biryani House', _id: '101' }
  });
};


// Handle review POST
const doAddReview = (req, res) => {
  const { author, rating, reviewText } = req.body;
  console.log("Review Submitted:", author, rating, reviewText);
  res.render('locations-review-form', {
    title: 'Review Biryani House',
    location: { name: 'Biryani House', _id: '101' },
    message: 'Thanks for your review (dummy)!'
  });
};


// Export all functions
module.exports = {
  homelist,
  locationInfo,
  addReview,
  doAddReview
};
