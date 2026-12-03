// One-off migration: gives every existing listing a sensible category WITHOUT deleting data.
//   node init/addCategories.js
// Only listings that have no category yet are touched. Owners can change it later via Edit.
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// First matching rule wins. Matches against title + description + location.
const RULES = [
    ["Castles",       /castle|palace|fort\b|chateau/i],
    ["Arctic",        /arctic|igloo|iceland|northern lights|glacier/i],
    ["Amazing Pools", /pool|infinity|maldives|overwater/i],
    ["Camping",       /camp|tent|glamp|safari|treehouse/i],
    ["Farms",         /farm|ranch|vineyard|barn|countryside|cotswolds/i],
    ["Mountains",     /mountain|chalet|ski|cabin|aspen|banff|verbier|manali|montana|lake tahoe|hill/i],
    ["Iconic Cities", /penthouse|loft|downtown|brownstone|canal house|city|tokyo|new york|amsterdam|boston|miami|dubai/i],
    ["Rooms",         /room|apartment|studio|cottage|bungalow|villa|house/i],
];

const pickCategory = (l) => {
    const text = `${l.title || ""} ${l.description || ""} ${l.location || ""}`;
    const rule = RULES.find(([, re]) => re.test(text));
    return rule ? rule[0] : "Trending";
};

(async () => {
    await mongoose.connect(MONGO_URL);
    const listings = await Listing.find({ category: { $exists: false } });
    for (const l of listings) {
        await Listing.updateOne({ _id: l._id }, { $set: { category: pickCategory(l) } });
        console.log(`${l.title}  ->  ${pickCategory(l)}`);
    }
    console.log(`Updated ${listings.length} listing(s).`);
    await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
