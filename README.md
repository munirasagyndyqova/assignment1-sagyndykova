# Assignment 1 - Songs API (Node.js)

- **Full name:** Munira Sagyndykova
- **Group:** SE-2536
- **Last digit of student ID:** 7
- **Variant:** 7 - Songs (`/api/songs`)

A JSON REST API built with pure Node.js (no frameworks). Data is stored in `data/songs.json`.

## Install and run

```bash
npm install
npm start      # runs the server on port 3000 (or process.env.PORT)
npm run dev    # runs the server with auto-restart (node --watch)
```

The server runs at `http://localhost:3000`.

## Endpoints

Song fields: `title`, `artist`, `genre` (strings), `durationSec` (positive integer). The server sets `id`, `createdAt`, `updatedAt`.

| Method | Path | Description | Example |
|---|---|---|---|
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/songs` | List songs, filter by `?artist=` | `curl "http://localhost:3000/api/songs?artist=Queen"` |
| GET | `/api/songs/:id` | Get one song | `curl http://localhost:3000/api/songs/ID` |
| POST | `/api/songs` | Create a song | `curl -X POST http://localhost:3000/api/songs -H "Content-Type: application/json" -d '{"title":"Starboy","artist":"The Weeknd","genre":"R&B","durationSec":230}'` |
| PUT | `/api/songs/:id` | Replace a song | `curl -X PUT http://localhost:3000/api/songs/ID -H "Content-Type: application/json" -d '{"title":"A","artist":"B","genre":"C","durationSec":200}'` |
| PATCH | `/api/songs/:id` | Update given fields | `curl -X PATCH http://localhost:3000/api/songs/ID -H "Content-Type: application/json" -d '{"genre":"Pop"}'` |
| DELETE | `/api/songs/:id` | Delete a song | `curl -X DELETE http://localhost:3000/api/songs/ID` |

Replace `ID` with a real song id.

## Testing

The Postman collection is in `postman/assignment1.postman_collection.json` (7 endpoint requests and 4 error cases).

## AI usage statement

I used Claude (an AI assistant by Anthropic) to explain the assignment step by step, to help write and debug the code, and to help with Postman setup. I ran and tested the project myself and I can explain how the code works.