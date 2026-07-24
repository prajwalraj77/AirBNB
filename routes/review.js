const express = require("express")
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/expressError.js")
const { listingSchema, ReviewSchema } = require("../validateSchema.js")
const mongoose = require("mongoose")

const { isLoggedin, isReviewAuthor, validatereview,IsReviewLoggedIn } = require("../middleware.js")
const reviewController = require("../controllers/reviews.js")


router.post(
    "/",
    IsReviewLoggedIn,
    validatereview,
    wrapAsync(reviewController.createReview)
);

router.delete(
    "/:reviewId",
    isLoggedin,
    isReviewAuthor,
    wrapAsync(reviewController.reviewDelete)
);

module.exports = router;