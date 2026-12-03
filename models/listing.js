const mongoose = require("mongoose") ;
const Schema = mongoose.Schema ;
const Review = require("./review.js") ;
const { CATEGORY_NAMES, DEFAULT_CATEGORY } = require("../utils/categories.js");

const listingsSchema = new Schema({
    title :{
        type : String ,
        required : true,
    },
    description :{
        type : String ,
    },
    image: {
        url : String,
        filename : String,
    },
    price :{
        type : Number,
    },
    location :{
        type : String,
    },
    country :{
        type : String,
    },
    category : {
        type : String,
        enum : CATEGORY_NAMES,
        default : DEFAULT_CATEGORY,
        index : true,
    },
    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref : "Review",
        }
    ],
    owner : {
        type : Schema.Types.ObjectId ,
        ref : "User" ,
    },
    geometry : {
        type: {
            type: String, // Don't do `{ location: { type: String } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    }
});

// Handling delete listings
listingsSchema.post("findOneAndDelete",async (listing) =>{
    if(listing){
        await Review.deleteMany({_id : {$in : listing.reviews}})
    }
});

const Listing = mongoose.model("Listing",listingsSchema) ;
module.exports = Listing;