# Talat Portfolio - Next.js Migration

This is a Next.js migration of the original PHP-based portfolio website for Talat Doğan Evci.

## Original Project

The original project was a PHP-based portfolio with:
- MySQL database for projects and contact messages
- PHP backend with API endpoints
- Static HTML/CSS/JS frontend
- Admin panel for managing content
- Interactive terminal for running Python cybersecurity tools

## Migration Changes

### Frontend
- Converted from PHP/HTML to React/Next.js components
- Maintained the original cyber-themed CSS styling
- Converted static sections to dynamic React components

### Backend
- Replaced PHP API routes with Next.js API routes
- Changed from MySQL to file-based JSON storage for simplicity
- Maintained contact form functionality
- Projects are now served from static data/API

### Admin Panel
- Converted PHP admin pages to Next.js pages
- Simple authentication using localStorage
- Dashboard for viewing projects and messages

### Python Scripts
- Scripts are now downloadable instead of executable
- Terminal section shows information about scripts rather than running them
- All scripts are available in `/public/runner_repos/`

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.


## Project Structure

```
src/
├── app/
│   ├── api/           # API routes
│   ├── admin/         # Admin pages
│   ├── components/    # React components
│   ├── globals.css    # Global styles
│   └── page.tsx       # Main page
├── components/        # Shared components
└── ...
public/
├── assets/            # Static assets (CSS, JS, images)
├── runner_repos/      # Python scripts
└── ...
```

## API Routes

- `GET /api/projects` - Get all projects
- `POST /api/contact` - Submit contact form
- `GET /api/messages` - Get all messages (admin only)

## Future Improvements

- Add proper database integration (PostgreSQL, MongoDB)
- Implement proper authentication with sessions
- Add image upload functionality
- Convert Python script execution to server-side API
- Add proper error handling and validation
- Implement proper admin user management
