const about = (req, res) => {
  // Render the dedicated about view
  res.render('about', {
    title: 'About Loc8r'
  });
};


module.exports = {
  about
};
