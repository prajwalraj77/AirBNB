const Joi = require("joi");

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required().max(30),
        discription: Joi.string().required().max(30),
       
        price: Joi.number().required().min(0),
        location: Joi.string().required(),
        country: Joi.string().required(),

    }).required()
})


module.exports.ReviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required(),
        comment: Joi.string().required()
    }).required()
})