const mongoose = require("mongoose")
const Review = require("./review");

let listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    discription: String,
    image: {
        url: String,
        filename: String
    },
    price: Number,
    location: String,
    country: String,
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review"
        }],
    geometry: {
        type: {
            type: String,
            enum: ["Point"],
        },

        coordinates: {
            type: [Number],
        }
    }
});

listingSchema.post("findOneAndDelete", async (list) => {

    if (list) {
        await Review.deleteMany({
            _id: { $in: list.reviews }
        });
    }

});

const Listing = mongoose.model("Listing", listingSchema)

module.exports = Listing