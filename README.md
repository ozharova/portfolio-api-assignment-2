# Personal Portfolio Management System

## Student

Assem Ozharova  
Group SE-2508

## Objective

Build a REST API with Node.js and Express.js to manage portfolio profiles. The project uses MVC-style separation, modular routes, validation middleware and JSON responses.

## Technologies

- Node.js
- Express.js
- JavaScript (CommonJS)
- Postman

## Project setup

1. Clone the repository and open the project folder.
2. Install dependencies with `npm install`.
3. Start the server with `node app.js`.
4. Send requests to `http://localhost:3000/api/profiles` in Postman.

The server listens on port 3000. Stop it with Control + C.

## Project structure

- `app.js` configures the server, JSON parser, routes and error handlers.
- `models/profileModel.js` stores profiles in an array and implements data operations.
- `controllers/profileController.js` calls the model and sends HTTP responses.
- `routes/profileRoutes.js` connects HTTP methods and paths to controller functions.
- `middleware/validateProfile.js` checks required fields before POST and PUT.
- `middleware/errors.js` handles unknown routes and server errors.

The API returns JSON. Postman is the client used to test it. Profile changes are stored in memory and reset when the server restarts.

## API endpoints

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| GET | `/api/profiles` | Get all profiles | 200 |
| GET | `/api/profiles/:id` | Get one profile | 200 |
| POST | `/api/profiles` | Create a profile | 201 |
| PUT | `/api/profiles/:id` | Update a profile | 200 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 |

POST and PUT accept JSON with non-empty string fields `name`, `email`, `title` and `bio`. The example also includes a `skills` array. The server assigns the ID on creation.

```json
{
  "name": "Olzhas Azirali",
  "email": "olzhas@example.com",
  "title": "Developer",
  "bio": "I am a student.",
  "skills": ["JavaScript", "Python"]
}
```

## Implementation steps

### Step 1 — Initialize the project

I initialized the Node.js project with `npm init -y` and installed Express with `npm install express`.

![Node.js and Express setup](screenshots/01-npm-setup.png)

### Step 2 — Organize the folders

I created separate folders for models, controllers, routes and middleware.

![Project folders](screenshots/02-project-folders.png)

### Step 3 — Create the profile model

I started with an array containing a profile. I then added functions to read, create, update and remove profiles.

![Initial profile model](screenshots/03-profile-model.png)

### Step 4 — Configure and start the server

I connected the JSON parser and profile router in `app.js`. The router uses controller functions to process requests. Validation runs before creating or updating a profile. I placed the 404 and error handlers after the routes.

![Starting the Express server](screenshots/04-server-start.png)

## Postman testing

### Step 5 — Get all profiles

GET returned 200 OK and a JSON array.

![GET all profiles](screenshots/05-get-all.png)

### Step 6 — Get one profile

GET with ID 1 returned 200 OK and one profile object.

![GET one profile](screenshots/06-get-one.png)

### Step 7 — Create a profile

POST with a JSON body returned 201 Created and a new profile with ID 2.

![POST create profile](screenshots/07-create.png)

### Step 8 — Update a profile

PUT with ID 2 returned 200 OK. The updated profile kept the same ID.

![PUT update profile](screenshots/08-update.png)

### Step 9 — Delete a profile

DELETE with ID 2 returned 200 OK and a deletion message.

![DELETE profile](screenshots/09-delete.png)

### Step 10 — Validate required fields

POST with only a name returned 400 Bad Request because required fields were missing.

![Missing required fields](screenshots/10-required-fields.png)

### Step 11 — Check a missing profile

GET with the deleted ID 2 returned 404 Not Found and a profile-not-found message.

![Profile not found](screenshots/11-profile-not-found.png)

### Step 12 — Check an unknown route

GET to `/api/test` returned 404 Not Found and a route-not-found message.

![Unknown route](screenshots/12-route-not-found.png)

## Reflection

I practiced separating routes, controllers and models in an Express application. I learned how middleware checks request data and how HTTP status codes help explain API responses. Testing in Postman helped me follow the request and response for each CRUD operation.
