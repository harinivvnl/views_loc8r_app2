/* controllers/main.js */


// Sign In GET
const signin = (req, res) => {
  res.render('signin', { title: 'Sign In' });
};


// Sign In POST
const doSignin = (req, res) => {
  const { email, password } = req.body;
  console.log("Sign In Submitted:", email, password);
  res.render('signin', { title: 'Sign In', message: 'Login successful (dummy)' });
};


// Register GET
const register = (req, res) => {
  res.render('register', { title: 'Register' });
};


// Register POST
const doRegister = (req, res) => {
  const { name, email, password } = req.body;
  console.log("Register Submitted:", name, email, password);
  res.render('register', { title: 'Register', message: 'Registration successful (dummy)' });
};


// Reviews GET
const review = (req, res) => {
  res.render('review', {
    title: 'User Reviews',
    reviews: [
      { author: 'Avinash', rating: 5, timestamp: '1 Aug 2025', reviewText: 'Amazing environment!' },
      { author: 'Tanish', rating: 4, timestamp: '10 Aug 2025', reviewText: 'WiFi could be faster.' }
    ]
  });
};


// Reviews POST
const doReview = (req, res) => {
  const { author, rating, reviewText } = req.body;
  console.log("Review Submitted:", author, rating, reviewText);
  res.render('review', {
    title: 'User Reviews',
    message: 'Review submitted successfully (dummy)',
    reviews: [
      { author, rating, reviewText, timestamp: new Date().toDateString() }
    ]
  });
};


module.exports = {
  signin,
  doSignin,
  register,
  doRegister,
  review,
  doReview
};


