<<<<<<< HEAD
# WanderLust 🌍

A full-stack Airbnb-inspired web application built using Node.js, Express.js, MongoDB, and EJS — allowing users to browse, create, edit, and delete travel listings.

![WanderLust](https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=60)

---

## 🚀 Features

- 🏠 View all travel listings
- ➕ Add new listings with image, price, location & country
- ✏️ Edit existing listings
- 🗑️ Delete listings
- 🖼️ Default fallback image if no image URL is provided
- 📱 Responsive navbar and footer
- 🔁 RESTful routing
- 🗃️ MongoDB database integration
- 🖥️ Server-side rendering using EJS
- 🔄 Method Override for PUT & DELETE requests
- 🔍 **Smart search** (title, location, country, category, description) – case-insensitive, partial match, regex-safe
- 🗂️ **Category filtering** (Trending, Rooms, Iconic Cities, Mountains, Castles, Amazing Pools, Camping, Farms, Arctic) driven by MongoDB data
- 🔗 Search + category work together: `/listings?search=Manali&category=Mountains`
- 🏷️ Category dropdown on New / Edit listing forms (validated by Joi + Mongoose enum)
- 📱 Responsive navbar, horizontally scrollable category bar and card grid

---

## 🛠️ Tech Stack

### Frontend
- HTML5, CSS3
- Bootstrap 5
- EJS Templates (with ejs-mate layouts)

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Other Packages
- `ejs-mate` — layout support for EJS
- `method-override` — enables PUT & DELETE from HTML forms
- `dotenv` — environment variable management

---

## 📂 Project Structure

```
WanderLust/
│
├── models/
│   └── listing.js          # Mongoose schema & model
│
├── views/
│   ├── layouts/
│   │   └── boilerplate.ejs # Main layout (navbar + footer)
│   └── listings/
│       ├── index.ejs       # All listings
│       ├── show.ejs        # Single listing detail
│       ├── new.ejs         # Create listing form
│       └── edit.ejs        # Edit listing form
│
├── public/                 # Static assets (CSS, JS)
│
├── init/
│   ├── data.js             # Sample seed data
│   └── index.js            # DB initialization script
│
├── app.js                  # Main Express app
├── package.json
└── README.md
```

---

## 🔗 Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/Listings` | View all listings |
| GET | `/Listings/new` | Show create form |
| POST | `/Listings` | Create new listing |
| GET | `/Listings/:id` | View listing detail |
| GET | `/Listings/:id/edit` | Show edit form |
| PUT | `/Listings/:id` | Update listing |
| DELETE | `/Listings/:id` | Delete listing |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone <your-github-repo-link>
cd WanderLust
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start MongoDB

Make sure MongoDB is running locally:

```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

### 4️⃣ Seed the database

```bash
node init/index.js
```

> ⚠️ This deletes all existing data and inserts fresh sample listings.

### 5️⃣ Run the application

```bash
nodemon app.js
# or
node app.js
```

---

## 🌐 Local Development

Open your browser and visit:

```
http://localhost:8080/Listings
```

---

## 🔍 Search & Category Filtering

| URL | Result |
|-----|--------|
| `/listings` | All listings |
| `/listings?search=Manali` | Listings whose title / location / country / category / description contain "Manali" |
| `/listings?category=Mountains` | Only Mountains listings |
| `/listings?search=Manali&category=Mountains` | Both filters combined |

How it works (`controllers/listings.js` → `utils/listingFilters.js`):
- Input is sanitised (string only, trimmed, max 100 chars, max 6 words).
- Every word must match at least one searchable field (`$and` of `$or`s) using a case-insensitive regex built from **escaped** text, so characters like `(`, `[` or `.*` can never break the query.
- The category must be one of the 9 allowed names (`utils/categories.js`, the single source of truth); unknown values are ignored with a warning.
- Listings created before categories existed are treated as **Trending**.

### Existing database? Add categories to old listings
```bash
node init/addCategories.js
```
Only listings without a `category` are updated (nothing is deleted). Owners can correct any guess from the Edit page.

### Run the project
```bash
npm install
node init/index.js           # loads sample listings (creates demo user: demo / demo1234 if none exists)
node app.js                  # http://localhost:8080/listings
```
`node init/index.js` DELETES all listings first. If you want to keep your existing listings, skip it and run `node init/addCategories.js` instead.

### Quick self-test of the search logic (no database needed)
```bash
npm i --no-save mingo
node test-search.js
```

## 🗃️ Database Schema

```javascript
{
  title: String,        // required
  description: String,
  image: {
    filename: String,   // default: "listingimage"
    url: String,        // default: fallback image
  },
  price: Number,
  location: String,
  country: String,
  category: {           // NEW - one of the 9 categories
    type: String,
    enum: ["Trending","Rooms","Iconic Cities","Mountains","Castles","Amazing Pools","Camping","Farms","Arctic"],
    default: "Trending",
    index: true,
  },
  // plus owner, reviews, geometry (unchanged)
}
```

---

## 🐛 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Image not showing | Use a direct image URL (e.g. `images.unsplash.com/...`), not a webpage link |
| `Cannot read properties of null` | Listing ID is invalid — go back to `/Listings` and pick a valid listing |
| `ValidationError: Cast to string failed` | Ensure `image` in schema is an Object `{ filename, url }`, not a String |

---

## 🔥 Future Improvements

- [ ] User Authentication (Passport.js)
- [ ] Image Uploads (Cloudinary + Multer)
- [ ] Reviews & Ratings
- [ ] Booking System
- [ ] Maps Integration (Mapbox)
- [x] Search & Filters
- [ ] Error Handling Middleware
- [ ] Flash Messages

---

## 👩‍💻 Author

**Sushmita Dhandar**
- GitHub: [@your-username](https://github.com/dhandar)
- LinkedIn: [your-linkedin](https://linkedin.com/in/sush2000)

---

## 📄 License

This project is built for learning and educational purposes.
=======
# WanderLust-Project-Using-MERN-Stack
Airbnb-style listings app with smart search, category filters, reviews and maps. Node.js, Express, MongoDB, EJS.
>>>>>>> 4f4860139c562b963856d7f88a1bb5f95fd38ba7
