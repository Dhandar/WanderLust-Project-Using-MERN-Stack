const ROOT = __dirname; process.chdir(ROOT); process.argv[2] = ROOT;
const path = require("path"), root = process.argv[2];
const R = (p) => require(path.join(root, p));
const { Query } = require(path.join(root, "node_modules/mingo"));
const { parseFilters, buildListingQuery } = R("utils/listingFilters.js");
const Listing = R("models/listing.js");

const data = [
 {title:"Mountain Retreat",location:"Aspen",country:"United States",category:"Mountains",price:1000,description:"cabin"},
 {title:"Manali Snow Lodge",location:"Manali, Himachal",country:"India",category:"Mountains",price:2000,description:"snow"},
 {title:"Manali Riverside Camp",location:"Manali",country:"India",category:"Camping",price:900,description:"tents"},
 {title:"Old Loft",location:"New York City",country:"United States",description:"legacy listing, no category"},
 {title:"Castle in Scotland",location:"Highlands",country:"United Kingdom",category:"Castles",price:5000,description:"x"},
];
const run = (q) => new Query(buildListingQuery(parseFilters(q))).find(data).all().map(d=>d.title);
let pass=0, fail=0;
const t=(name,got,exp)=>{const ok=JSON.stringify(got.sort())===JSON.stringify(exp.sort());ok?pass++:fail++;console.log((ok?"PASS ":"FAIL ")+name, ok?"":JSON.stringify(got));};

t("1 city search (case-insens.)", run({search:"manali"}), ["Manali Snow Lodge","Manali Riverside Camp"]);
t("2 title search partial", run({search:"retre"}), ["Mountain Retreat"]);
t("3 Mountains only", run({category:"Mountains"}), ["Mountain Retreat","Manali Snow Lodge"]);
t("4 Camping only", run({category:"Camping"}), ["Manali Riverside Camp"]);
t("5 Manali + Mountains", run({search:"Manali",category:"Mountains"}), ["Manali Snow Lodge"]);
t("6 change category", run({search:"Manali",category:"Camping"}), ["Manali Riverside Camp"]);
t("7 clear -> all", run({}), data.map(d=>d.title));
t("8 unavailable -> none", run({search:"Atlantis"}), []);
t("country search", run({search:"india"}), ["Manali Snow Lodge","Manali Riverside Camp"]);
t("category-name search", run({search:"castles"}), ["Castle in Scotland"]);
t("multi-word search", run({search:"aspen united"}), ["Mountain Retreat"]);
t("legacy (no category) counts as Trending", run({category:"Trending"}), ["Old Loft"]);
t("unsafe regex '(' safe", run({search:"("}), []);
t("unsafe regex '[a-' safe", run({search:"[a-"}), []);
t("regex '.*' is literal", run({search:".*"}), []);
t("array param ignored", run({search:["a","b"]}), data.map(d=>d.title));
t("invalid category ignored", run({category:"Beaches"}), data.map(d=>d.title));
t("category case-normalised", run({category:"mountains"}), ["Mountain Retreat","Manali Snow Lodge"]);
t("long input truncated, no throw", (()=>{run({search:"a".repeat(5000)});return []})(), []);
// schema checks
const bad = new Listing({title:"x",category:"Beaches",geometry:{type:"Point",coordinates:[1,1]}}).validateSync();
t("schema rejects bad category", [!!(bad&&bad.errors.category)], [true]);
t("schema default Trending", [new Listing({title:"x"}).category], ["Trending"]);
const {listingSchema}=R("schema.js");
const base={title:"a",description:"b",location:"c",country:"d",price:1};
t("Joi accepts valid category", [!listingSchema.validate({listing:{...base,category:"Camping"}}).error], [true]);
t("Joi rejects bad category", [!!listingSchema.validate({listing:{...base,category:"Beaches"}}).error], [true]);
t("Joi still accepts no category", [!listingSchema.validate({listing:base}).error], [true]);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
