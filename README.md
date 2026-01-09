# A and Q Custom Wheels and Tires - Web Application

Built with [Next.js](https://nextjs.org), [Prisma](https://prisma.io), and [Tailwind CSS](https://tailwindcss.com).

## Getting Started

1.  **Clone the repository** (if not already done).
2.  **Install dependencies**:
    ```bash
    npm install
    # or
    npm install --force # if peer dep issues arise
    ```
3.  **Setup Environment**:
    - Ensure `.env` exists with `DATABASE_URL="file:./dev.db"` (for SQLite).
    - Set `ADMIN_PASSWORD="admin123"` (or custom) in `.env` if desired.

4.  **Database Setup**:
    - Run migrations:
      ```bash
      npx prisma migrate dev --name init
      ```
    - Seed data (Manual SQL script usage):
      ```bash
      cat prisma/seed.sql | sqlite3 dev.db
      ```

5.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Visit `http://localhost:3000`.

## Testing

Run the included parsing unit test:
```bash
npx tsx test/parsing.ts
```

## Admin Access

- **URL**: `/admin/login`
- **Default Password**: `admin123`
- **Features**: 
  - Manage Tire Listings (Create, Archive, Replace).
  - View Service Requests.
  - Dashboard Overview.
