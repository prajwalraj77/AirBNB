const Listing = require("../models/listing.js")
const mongoose = require("mongoose")

const getCoordinates = require("../utils/geocoder");

module.exports.index = async (req, res) => {

    let allListings = await Listing.find()
    res.render("./listings/index.ejs", { allListings })
}

module.exports.renderNewform = (req, res) => {
    res.render("./listings/newList.ejs")

}

module.exports.newListing = async (req, res, next) => {
    let newListing = req.body.listing;
    newListing.image = {
        url: req.file.secure_url,
        filename: req.file.public_id,
    };
    const result = await getCoordinates(
        `${newListing.location}, ${newListing.country}`
    );

    if (result.length) {
        newListing.geometry = {
            type: "Point",
            coordinates: [
                parseFloat(result[0].lon),
                parseFloat(result[0].lat)
            ]
        };
    }
    newListing.owner = req.user._id;
    await Listing.create(newListing);
    req.flash("success", "Listing created successfully!")
    res.redirect("/listings");
}

module.exports.renderShowListing = async (req, res) => {
    let { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ExpressError(400, "Page not found");
    }

    let listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Listing dosent exist!")
        return res.redirect("/listings")
    }
    res.render("./listings/show.ejs", { listing })
}


module.exports.renderUpdateListing = async (req, res) => {
    let { id } = req.params
    let listing = await Listing.findById(id)
    if (!listing) {
        req.flash("error", "Listing dosent exist!")
        return res.redirect("/listings")
    }
    
    let orginalImage = listing.image.url
    orginalImage.replace("upload/", "upload/w_250,h_100")
    res.render("./listings/edit.ejs", { listing, orginalImage })
}

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let newListing = req.body.listing;

    if (!newListing) {
        throw new ExpressError(400, "send valid data")
    }

    if (req.file) {
        newListing.image = {
            url: req.file.secure_url,
            filename: req.file.public_id,
        }
    };

    const result = await getCoordinates(
        `${newListing.location}, ${newListing.country}`
    );
    if (result.length) {
        newListing.geometry = {
            type: "Point",
            coordinates: [
                parseFloat(result[0].lon),
                parseFloat(result[0].lat)
            ]
        };
    }

    let updated = await Listing.findByIdAndUpdate(
        id,
        newListing,
        { returnDocument: "after" }
    );
    req.flash("success", "Listing Updated!")
    res.redirect(`/listings/${id}`)
}

module.exports.deletingListing = async (req, res) => {
    let { id } = req.params
    await Listing.findByIdAndDelete(id)
    req.flash("success", "Listing Deleted successfully!")
    res.redirect("/listings")
}