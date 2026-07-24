const express = require("express")
const router = express.Router()
const Review = require("../models/review.js")
const { listingSchema, ReviewSchema } = require("../validateSchema.js");
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/expressError.js")
const { isLoggedin } = require("../middleware.js")
const { isOwner ,validateListing} = require("../middleware.js")
const { populate } = require("../models/user.js")
const listingController =require("../controllers/listings.js")

const multer = require("multer");

const { storage } = require("../cloudConfig");
const upload = multer({ storage });


router.get("/", wrapAsync(listingController.index))

router.route("/newlisting")
.get( isLoggedin, listingController.renderNewform)
.post(upload.single('listing[image][url]'),wrapAsync(listingController.newListing))

router.route("/:id")
.get(wrapAsync(listingController.renderShowListing))
.patch(upload.single('listing[image][url]'), isLoggedin, isOwner, validateListing, wrapAsync(listingController.updateListing))
.delete( isLoggedin, isOwner, wrapAsync(listingController.deletingListing))

router.get("/:id/edit", isLoggedin, isOwner, wrapAsync(listingController.renderUpdateListing))

module.exports = router;