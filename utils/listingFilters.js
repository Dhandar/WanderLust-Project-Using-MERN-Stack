const { CATEGORY_NAMES, DEFAULT_CATEGORY } = require("./categories.js");

const MAX_SEARCH_LENGTH = 100;
const MAX_TOKENS = 6;
const SEARCH_FIELDS = ["title", "location", "country", "category", "description"];

// Escape every regex metacharacter so user input is always treated as plain text.
// This prevents invalid patterns (e.g. "(" or "[") and ReDoS-style input.
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&");

// Read and sanitise ?search= and ?category= from the query string.
// Returns { search, category, invalidCategory }.
function parseFilters(query = {}) {
    // Express can hand us arrays/objects (?search=a&search=b) -> only accept strings.
    const rawSearch = typeof query.search === "string" ? query.search : "";
    const rawCategory = typeof query.category === "string" ? query.category.trim() : "";

    const search = rawSearch.replace(/\s+/g, " ").trim().slice(0, MAX_SEARCH_LENGTH);

    // Category must exactly match one of the known names (case-insensitive match is
    // accepted and normalised, e.g. "mountains" -> "Mountains").
    const category = CATEGORY_NAMES.find((c) => c.toLowerCase() === rawCategory.toLowerCase()) || "";
    const invalidCategory = rawCategory !== "" && category === "";

    return { search, category, invalidCategory };
}

// Build the MongoDB filter.
//  - Every word typed must match at least one searchable field (AND of ORs),
//    so "Aspen United States" or "mountain retreat" work as expected.
//  - Matching is partial and case-insensitive.
//  - The category filter is an exact match and is AND-ed with the search.
function buildListingQuery({ search, category }) {
    const conditions = [];

    if (search) {
        const tokens = search.split(" ").filter(Boolean).slice(0, MAX_TOKENS);
        for (const token of tokens) {
            const regex = new RegExp(escapeRegex(token), "i");
            conditions.push({ $or: SEARCH_FIELDS.map((field) => ({ [field]: regex })) });
        }
    }

    if (category) {
        if (category === DEFAULT_CATEGORY) {
            // Listings created before the category field existed count as "Trending".
            conditions.push({ $or: [{ category: DEFAULT_CATEGORY }, { category: { $exists: false } }] });
        } else {
            conditions.push({ category });
        }
    }

    if (conditions.length === 0) return {};
    return conditions.length === 1 ? conditions[0] : { $and: conditions };
}

module.exports = { parseFilters, buildListingQuery, escapeRegex, MAX_SEARCH_LENGTH };
