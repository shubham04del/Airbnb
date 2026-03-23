const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { listingSchema, reviewSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const review = require("../models/review.js");
const Listing = require("../models/listing.js");
const reviewController = require("../controllers/reviews.js");
const {
  isLoggedIn,
  validateReview,
  isreviewAuthor,
} = require("../middleware.js");

//Reviews
//Post Route
router.post(
  "/reviews",
  validateReview,
  isLoggedIn,
  wrapAsync(reviewController.createReview),
);

//Delete Review Route
router.delete(
  "/reviews/:reviewId",
  isLoggedIn,
  isreviewAuthor,
  wrapAsync(reviewController.destroyreview),
);

module.exports = router;
