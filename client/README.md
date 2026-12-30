# MentorX Client

The web app for MentorX, an engineering mentorship community with a dark, neon-accented interface for mentors and builders.

## Run locally

1. Configure `server/.env` with `MONGO_URL` and `JWT_SECRET`.
2. Set `VITE_GOOGLE_CLIENT_ID` in `client/.env` to enable Google sign-in for builder login and registration. Configure `GOOGLE_CLIENT_ID` on the server to the same OAuth client ID. Configure `GOOGLE_USER`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_REFRESH_TOKEN` for email verification. Mentor registration and builder profile-image uploads also require `IMAGEKIT_PRIVATE_KEY`.
3. Start the API with `npm run dev` from `server/`.
4. Start the client with `npm run dev` from `client/`. Vite proxies `/api` requests to `http://localhost:3000`.

In production, the client defaults to `https://mentorx-mern-app.onrender.com` for API and Socket.IO requests. Set `VITE_API_URL` in the client environment to override it, and set `CLIENT_ORIGIN` in the server environment to the frontend origin. `CLIENT_ORIGIN` accepts a comma-separated list.

Builder and mentor registrations require email OTP verification. Mentors can sign in only after their email has been verified and an administrator has approved their profile.
