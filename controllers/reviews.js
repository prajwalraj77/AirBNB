const Listing = require("../models/listing.js")
const ExpressError = require("../utils/expressError.js")
const Review = require("../models/review.js")

module.exports.createReview=async (req, res) => {
        const { listingId } = req.params;

        const listing = await Listing.findById(listingId);

        const newReview = new Review(req.body.review);
        newReview.author = req.user._id;

        listing.reviews.push(newReview);

        await newReview.save();
        await listing.save();

        req.flash("success", "Review created!");
        res.redirect(`/listings/${listingId}`);
    }

module.exports.reviewDelete=async (req, res) => {
        const { reviewId, listingId } = req.params;

        await Listing.findByIdAndUpdate(listingId, {
            $pull: { reviews: reviewId }
        });

        await Review.findByIdAndDelete(reviewId);

        req.flash("success", "Review Deleted!");
        res.redirect(`/listings/${listingId}`);
    }    