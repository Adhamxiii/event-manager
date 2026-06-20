# Event Manager

A full-stack event management app built with Next.js. Create events, share invite links, and track RSVPs — all from a clean dashboard.

## Table of Contents

- [Description](#description)
- [Installation](#installation)
- [Usage](#usage)
- [Live Demo](#live-demo)
- [Contributing](#contributing)
- [Contact Me](#contact-me)

## Description

**Event Manager** helps organizers plan gatherings and collect responses in one place. Sign in, create events with title, description, location, and date, then generate a shareable invite link. Guests can RSVP without an account by submitting their name, email, and response status (Going, Maybe, or Not Going).

### Features

- **Authentication** — Secure sign-in and sign-up powered by [Neon Auth](https://neon.tech/docs/auth)
- **Event dashboard** — View all your events with RSVP counts at a glance
- **Event details** — See attendee responses in a table with status breakdowns
- **Invite links** — Generate unique tokens so guests can RSVP via `/invite/[token]`
- **RSVP tracking** — Upsert responses by email so guests can update their status

### Tech Stack

| Layer     | Technology                                                                    |
| --------- | ----------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org)                                              |
| Language  | TypeScript                                                                    |
| Database  | PostgreSQL via [Prisma 7](https://www.prisma.io)                              |
| Auth      | [@neondatabase/auth](https://neon.tech/docs/auth)                             |
| UI        | [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) |
| Runtime   | React 19                                                                      |

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- A PostgreSQL database (e.g. [Neon](https://neon.tech))
- A Neon Auth project (for authentication)

### Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd event-manager
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the project root:

   ```env
   DATABASE_URL="postgresql://user:password@host:5432/dbname?sslmode=require"
   NEON_AUTH_BASE_URL="https://your-project.neonauth.neon.tech/neondb/auth"
   NEON_AUTH_COOKIE_SECRET="your-secure-random-secret"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Run database migrations**

   ```bash
   npx prisma migrate dev
   ```

5. **Generate the Prisma client** (if needed)

   ```bash
   npx prisma generate
   ```

6. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm start
```

## Usage

### Sign in

1. Go to `/auth/sign-in` (or `/auth/sign-up` to create an account).
2. After signing in, you are redirected to the dashboard.

### Create an event

1. From the dashboard, click **Create Event** or go to `/events/new`.
2. Fill in the title, description, location, and date.
3. Submit the form — you are redirected to the event details page.

### Share an invite link

1. Open an event from the dashboard (`/events/[eventId]`).
2. Click **Generate Invite Link** to create or refresh a unique token.
3. Copy the invite URL (`/invite/[token]`) and share it with guests.

### RSVP as a guest

1. Open the invite link shared by the organizer.
2. Enter your name and email.
3. Choose **Going**, **Maybe**, or **Not Going** and submit.
4. You can revisit the same link to update your response.

### View responses

On the event details page, organizers see:

- RSVP counts (Going / Maybe / Not Going)
- A table of all responses with name, email, status, and response date

## Live Demo

**[View Live Demo](event-manager-nine-rosy.vercel.app)**

## Contributing

Contributions are welcome. To get started:

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make your changes and test locally (`npm run dev`, `npm run lint`).
4. Commit with a clear message describing your change.
5. Open a pull request against the main branch.

Please keep pull requests focused and include a short description of what changed and why.

## Contact Me

**Adham**

- Email: [adhamxiii22@gmail.com](mailto:adhamxiii22@gmail.com)
- GitHub: [@Adhamxiii](https://github.com/Adhamxiii)

If you have questions, bug reports, or feature ideas, feel free to reach out or open an issue on the repository.
