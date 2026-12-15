# YouTuber Tycoon

A realistic YouTuber tycoon game with real-time video creation, accounts, database integration, and offline progress. Built to work on Android 4.4+ Chrome browsers.

## Features

- **Real-time Video Creation Pipeline**: 4 phases (Planning → Recording → Voiceover → Editing → Uploading)
- **Real-time Duration**: Each phase takes 15 minutes (1 hour total per video)
- **Offline Progress**: Video creation continues even when you're not playing
- **User Accounts**: Register and login with secure authentication
- **Leaderboard**: Compete with other players for most subscribers
- **Economy System**: Earn views, subscribers, and currency
- **Mobile Optimized**: Works on Android 4.4+ Chrome with ES5 polyfills
- **Neon PostgreSQL**: Cloud database for persistent data

## Tech Stack

- **Frontend**: HTML5, CSS3, ES5 JavaScript (with polyfills for Android 4.4)
- **Backend**: Node.js with Express
- **Database**: Neon PostgreSQL
- **Authentication**: JWT tokens with bcrypt password hashing

## Setup Instructions

### 1. Prerequisites

- Node.js (v14 or higher)
- npm
- Neon PostgreSQL account (free tier available at [neon.tech](https://neon.tech))

### 2. Clone and Install

```bash
cd /Users/student/Desktop/енсщщт
npm install
```

### 3. Database Setup

1. Create a Neon PostgreSQL project at [neon.tech](https://neon.tech)
2. Get your connection string from the Neon dashboard
3. Configure your `.env` file with the DATABASE_URL (see step 4)
4. Run the schema to create tables:

```bash
npm run init-db
```

Or manually with psql:

```bash
psql "postgresql://username:password@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require" -f database/schema.sql
```

Or use the Neon SQL editor to run the contents of `database/schema.sql`.

### 4. Environment Configuration

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Edit `.env`:

```
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
JWT_SECRET=your-secret-key-change-this-in-production
PORT=3000
NODE_ENV=development
```

### 5. Run the Server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

The server will run on `http://localhost:3000`

### 6. Access the Game

Open your browser and navigate to:
- Local: `http://localhost:3000`
- Mobile: Use your computer's IP address (e.g., `http://192.168.1.X:3000`)

## How to Play

### Creating an Account

1. Click "Register" on the login screen
2. Enter your username, email, and password
3. Optionally set a channel name
4. Click "Register" to create your account

### Creating a Video

1. Go to the "Content" tab
2. Click "Create video"
3. Enter a video title
4. Select a topic (Gaming, Vlog, Tutorial, etc.)
5. Add a description (optional)
6. Click "Create video"

### Video Creation Phases

Once planned, your video automatically goes through 4 phases (1 minute each for faster gameplay):

1. **Planning** - Review your video plan
2. **Recording** - Record the footage
3. **Voiceover** - Add voice commentary
4. **Editing** - Edit the video
5. **Uploading** - Upload to YouTube

**Note:** Phases now auto-advance automatically when complete - no manual clicking required! The progress bar shows real-time progress.

### Offline Progress

- Video creation continues in real-time even when you're offline
- When you return, the game calculates how much progress was made
- If a phase completed while you were away, it auto-advances to the next phase

### Monetization

To earn money from your videos, you need to join the YouTube Partner Program:

**Requirements:**
- 1,000 subscribers
- 4,000 public watch hours

**How to Apply:**
1. Go to the "Monetization" tab
2. Check your eligibility status
3. Once eligible, click "Apply for Monetization"
4. Wait for approval (typically 24 hours in-game)

**Earnings by Topic (RPM - Revenue Per 1,000 Views):**
- Gaming: $1.50 per 1k views
- Vlogs: $2.50 per 1k views
- Tutorials: $4.00 per 1k views
- Tech: $3.50 per 1k views
- Reviews: $3.00 per 1k views
- Comedy: $2.00 per 1k views
- Music: $1.00 per 1k views
- Lifestyle: $2.50 per 1k views

**Realistic Growth:**
- Videos continue to gain views over time (view growth simulation)
- Subscriber growth is based on views (5-15% conversion rate)
- Watch hours are tracked based on video duration and average watch time

### Leaderboard

- View the "Leaderboard" tab to see top YouTubers
- Ranked by subscribers, then total views
- Your rank updates automatically as you gain subscribers

### Earning Currency

- Only monetized channels earn revenue from views
- Revenue is calculated based on video topic and view count
- Currency accumulates in your account balance

## Database Schema

The database includes the following tables:

- **users**: User accounts, channel info, subscribers, currency
- **videos**: Video metadata, status, views, revenue
- **video_progress**: Tracks real-time progress for each phase
- **user_sessions**: Session tracking for offline progress
- **leaderboard**: Cached leaderboard data
- **video_views**: View history for analytics

See `database/schema.sql` for the complete schema.

## Android 4.4 Compatibility

The game includes ES5 polyfills for Android 4.4 Chrome:

- `String.prototype.includes`
- `Array.prototype.includes`, `findIndex`, `forEach`
- `Function.prototype.bind`
- `CustomEvent`
- `requestAnimationFrame`
- JSON parse/stringify

All JavaScript is written in ES5 syntax to ensure compatibility.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Videos
- `GET /api/videos` - Get user's videos
- `POST /api/videos` - Create new video (planning)
- `POST /api/videos/:id/start-recording` - Start recording phase
- `POST /api/videos/:id/start-voiceover` - Start voiceover phase
- `POST /api/videos/:id/start-editing` - Start editing phase
- `POST /api/videos/:id/start-uploading` - Start uploading phase
- `GET /api/videos/:id/progress` - Check video progress

### Users
- `GET /api/users/stats` - Get user statistics
- `GET /api/users/offline-progress` - Check offline progress
- `POST /api/users/session-start` - Start session
- `POST /api/users/session-activity` - Update session activity
- `POST /api/users/session-end` - End session

### Leaderboard
- `GET /api/leaderboard` - Get leaderboard
- `POST /api/leaderboard/update` - Update leaderboard (admin)

## Deployment

### Deploy to a Hosting Service

1. Deploy the Node.js backend to a service like:
   - Railway
   - Render
   - Heroku
   - Vercel (with serverless functions)

2. Set environment variables in your hosting platform

3. Update the `API_BASE` in `public/js/app.js` if needed

### Neon Database

Neon is already cloud-hosted, so no additional deployment needed. Just use your connection string in production.

## Future Enhancements

Potential features to add:

- Video upgrades (better equipment, editing software)
- Sponsorships and brand deals
- Collab videos with other players
- Channel customization (more options)
- Advanced video analytics dashboard
- Multiple video types with different durations
- More achievements
- Daily challenges
- Super Chat and memberships
- Merchandise shelf

## License

MIT License - Feel free to use and modify for your own projects.

## Support

For issues or questions, please refer to the project documentation or create an issue in the repository.
