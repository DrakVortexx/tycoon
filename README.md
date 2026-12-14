# YouTube Tycoon

A YouTube simulator tycoon game where you build your channel, create content, and grow your audience.

## Features

- ðŸŽ¬ Create and publish videos (Shorts and Long-form)
- ðŸ“Š Track analytics and channel growth
- ðŸ›  Upgrade equipment to improve video quality
- ðŸ’° Monetization and sponsorships
- ðŸ† Achievement system
- â˜ï¸ Cloud save support via Neon PostgreSQL
- ðŸ” User authentication with secure password hashing

## Setup

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/DrakVortexx/tycoon.git
cd tycoon
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser to `http://localhost:3000`

### Neon Database Setup (Optional but Recommended)

For cloud save and authentication functionality:

1. Create a Neon project at https://console.neon.tech
2. Go to the SQL Editor and run the commands in `schema.sql`
3. Copy your connection string from the Neon dashboard
4. Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```
5. Edit `.env` and replace `DATABASE_URL` with your Neon connection string:
   ```
   DATABASE_URL=postgresql://user:password@ep-xyz.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```
6. Restart the server for changes to take effect

## Game Controls

- **Dashboard**: View channel stats and recent activity
- **My Channel**: Customize your channel profile
- **Content**: Manage your video library
- **Create**: Publish new videos (costs energy)
- **Analytics**: View detailed performance metrics
- **Equipment**: Upgrade your gear
- **Monetization**: Track earnings and sponsorships
- **Achievements**: View unlocked achievements

## Game Mechanics

- Energy regenerates daily (20 energy per day)
- Videos gain views over time based on quality and equipment
- Equipment upgrades improve video performance
- Monetization unlocks at 1,000 subscribers + 4,000 watch hours (or 10M Shorts views)
- Sponsorships appear as your channel grows

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Express.js
- Database: Neon PostgreSQL
- Storage: LocalStorage (fallback) or Neon Database
- Password Hashing: SHA-256 (Web Crypto API)

## License

MIT

