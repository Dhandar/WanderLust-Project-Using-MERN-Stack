// Single source of truth for listing categories.
// Used by: Mongoose schema (enum), Joi validation, search/filter logic,
// the category bar on the index page and the New/Edit listing dropdowns.
const CATEGORIES = [
    { name: "Trending",      icon: "fa-solid fa-fire" },
    { name: "Rooms",         icon: "fa-solid fa-bed" },
    { name: "Iconic Cities", icon: "fa-solid fa-mountain-city" },
    { name: "Mountains",     icon: "fa-solid fa-mountain" },
    { name: "Castles",       icon: "fa-brands fa-fort-awesome" },
    { name: "Amazing Pools", icon: "fa-solid fa-person-swimming" },
    { name: "Camping",       icon: "fa-solid fa-campground" },
    { name: "Farms",         icon: "fa-solid fa-cow" },
    { name: "Arctic",        icon: "fa-regular fa-snowflake" },
];

const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);
const DEFAULT_CATEGORY = "Trending";

module.exports = { CATEGORIES, CATEGORY_NAMES, DEFAULT_CATEGORY };
