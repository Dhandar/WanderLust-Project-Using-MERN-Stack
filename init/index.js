// Seed script:  node init/index.js
// Deletes all listings and loads init/data.js (with category + geometry).
// If the database has no user yet, a demo user is created automatically:
//   username: demo   password: demo1234
require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const dbUrl = process.env.ATLASTDB_URL ;

// Used only when a listing in data.js has no category of its own
const RULES = [
  ["Castles", /castle|palace/i],
  ["Arctic", /arctic|igloo|iceland/i],
  ["Amazing Pools", /pool|maldives|island/i],
  ["Camping", /camp|tent|safari|treehouse/i],
  ["Farms", /farm|ranch|cotswolds/i],
  ["Mountains", /mountain|chalet|ski|cabin|aspen|banff|verbier|montana|tahoe/i],
  ["Iconic Cities", /penthouse|loft|downtown|brownstone|canal|tokyo|new york|amsterdam|boston|miami|dubai/i],
  ["Rooms", /apartment|cottage|bungalow|villa|house/i],
];
const pick = (l) => {
  const text = `${l.title} ${l.description} ${l.location}`;
  const rule = RULES.find(([, re]) => re.test(text));
  return rule ? rule[0] : "Trending";
};

(async () => {
  await mongoose.connect(dbUrl);
  console.log("SEED SCRIPT v2 running");

  let owner = await User.findOne();
  if (!owner) {
    owner = await User.register(new User({ email: "demo@example.com", username: "demo" }), "demo1234");
    console.log("No user found -> created demo user (username: demo, password: demo1234)");
  }

  await Listing.deleteMany({});
  const docs = initData.data.map((obj) => ({
    ...obj,
    owner: owner._id,
    category: obj.category || pick(obj),
    // placeholder map point; editing a listing in the app re-geocodes its real location
    geometry: obj.geometry || { type: "Point", coordinates: [77.209, 28.6139] },
  }));
  await Listing.insertMany(docs);
  console.log(`Seeded ${docs.length} listings for user ${owner.username}`);
  await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
