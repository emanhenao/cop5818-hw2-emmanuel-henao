# HW2: Building a RESTful API with Node.js, Express, MongoDB, and GitHub

Backend that serves the **breweries** dataset from HW1 and exposes CRUD + eight analytics endpoints.

## Tech
- Node.js + Express
- MongoDB + Mongoose
- Jest + Supertest
- Docker-ready (optional)

## Project Structure
```
project-root/
├── models/
│   └── Brewery.js
├── routes/
│   └── api.js
├── controllers/
│   ├── breweryController.js
│   └── questionsController.js
├── tests/
│   ├── api.test.js
│   └── setup-env.js
├── seed/
│   └── seed.js
├── app.js
├── package.json
├── .env.example
└── README.md
```

## Setup
1. **Install deps**
   ```bash
   npm install
   ```
2. **Configure env**
   ```bash
   cp .env.example .env
   # edit MONGODB_URI if needed
   ```
3. **Place dataset**
   - Option A: Put your `data.js` (with `{ data: [...] }`) in the project root.
   - Option B: Put `breweries_dataset.json` (array or `{ data: [...] }`) in either project root or `data/` folder.

4. **Seed DB**
   ```bash
   npm run seed
   ```

5. **Run the API**
   ```bash
   npm run start
   # or: npm run dev
   ```

## Endpoints
### CRUD
- `POST /api/breweries`
- `GET /api/breweries?q=<search>`
- `GET /api/breweries/:id`
- `PUT /api/breweries/:id`
- `DELETE /api/breweries/:id`

### Questions (answers computed from MongoDB)
- `GET /api/questions/q1` – How many breweries are in the dataset?
- `GET /api/questions/q2` – How many different distributions are there by brewery_type?
- `GET /api/questions/q3` – What state has the most breweries?
- `GET /api/questions/q4` – What city has the most breweries?
- `GET /api/questions/q5` – What is the percentage of 'micro' breweries?
- `GET /api/questions/q6` – How many different unique website domains are represented?
- `GET /api/questions/q7` – What is the average number of breweries per state?
- `GET /api/questions/q8` – What are the top 5 states by brewery count?

## curl / Postman Examples
```bash
# Q1
curl -s http://localhost:3000/api/questions/q1 | jq

# Create
curl -s -X POST http://localhost:3000/api/breweries   -H 'Content-Type: application/json'   -d '{ "name":"Demo Brewery", "city":"Orlando", "state":"Florida", "brewery_type":"micro" }' | jq

# List
curl -s http://localhost:3000/api/breweries | jq

# Update
curl -s -X PUT http://localhost:3000/api/breweries/<_id>   -H 'Content-Type: application/json'   -d '{ "city":"Winter Park" }' | jq

# Delete
curl -s -X DELETE http://localhost:3000/api/breweries/<_id> | jq
```

## Tests
```bash
npm test
```

## Git + GitHub
```bash
git init
git add -A
git commit -m "feat: scaffold Express + Mongoose API"
git commit -m "feat: add Brewery model and CRUD controller"
git commit -m "feat: implement HW1 analytics endpoints q1–q8"
git commit -m "test: add jest + supertest for CRUD and questions"
git commit -m "docs: add README and curl examples"
# Create a repo on GitHub, then:
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

## Data Provenance
- HW1 code and question wording inspired by your prior script (file `index.js`). 
- Dataset: 150-row subset aligned to Open Brewery DB schema, stored in `data.js` with a `{ data: [...] }` structure.

## Notes
- Indexes are added for name/city/state and a text index for simple full-text search.
- Aggregations use Mongo pipeline to produce the answers directly from the database.
- The seed script accepts either `data.js` or a JSON file.
```
