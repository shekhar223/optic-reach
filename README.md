# Optic Reach - Premium Digital Agency Website

A production-ready, full-stack website for Optic Reach - a digital marketing, creative production, and social media management agency.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Beautiful Design**: Dark luxury aesthetic with purple accents, cinematic animations
- **Full-Stack Architecture**: Frontend, Backend (API routes), Database (PostgreSQL + Prisma)
- **Admin Dashboard**: Secure authentication, inquiry management, portfolio CMS, content management
- **SEO Optimized**: Sitemap, robots.txt, meta tags, Open Graph, structured data
- **Responsive**: Mobile-first, works perfectly on all devices
- **Accessible**: Semantic HTML, ARIA labels, keyboard navigation

## 📁 Project Structure

```
optic-reach/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Database seeding
├── src/
│   ├── app/
│   │   ├── (public)/      # Public pages (home, about, services, portfolio, pricing, contact)
│   │   ├── admin/         # Admin dashboard (protected routes)
│   │   ├── api/           # API routes
│   │   ├── layout.tsx     # Root layout
│   │   ├── globals.css    # Global styles
│   │   ├── sitemap.ts     # Sitemap generation
│   │   └── robots.ts      # Robots.txt generation
│   ├── components/
│   │   ├── ui/            # Reusable UI components (Button, Input, Card, Badge)
│   │   ├── layout/        # Layout components (Navbar, Footer)
│   │   ├── sections/      # Page sections (Hero, Services, Portfolio, etc.)
│   │   └── admin/         # Admin dashboard components
│   ├── lib/
│   │   ├── prisma.ts      # Prisma client
│   │   ├── auth.ts        # NextAuth configuration
│   │   ├── email.ts       # Email notifications (Resend)
│   │   └── utils.ts       # Utility functions
│   └── middleware.ts      # Route protection
├── public/                # Static assets
├── .env.example           # Environment variables template
├── tailwind.config.ts     # Tailwind configuration
├── next.config.ts         # Next.js configuration
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd optic-reach
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   - `DATABASE_URL` - PostgreSQL connection string
   - `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
   - `RESEND_API_KEY` - For email notifications (optional)
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` - Admin credentials

4. **Set up the database:**
   ```bash
   npm run db:generate  # Generate Prisma client
   npm run db:push      # Push schema to database
   npm run db:seed      # Seed with sample data
   ```

5. **Start development server:**
   ```bash
   npm run dev
   ```

6. **Open http://localhost:3000**

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema changes to database |
| `npm run db:migrate` | Run migrations |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:seed` | Seed database with sample data |

## 🔐 Admin Dashboard

Access the admin dashboard at `/admin`

**Default credentials (after seeding):**
- Email: `admin@opticreach.com`
- Password: `admin123`

### Admin Features

- **Dashboard**: Overview stats, recent inquiries
- **Inquiries**: View, filter, search, update status, add notes, export CSV
- **Portfolio**: CRUD projects, upload images, manage categories
- **Content**: Manage all website content (hero, about, services, pricing, team, SEO)
- **Media**: Upload, organize, delete media assets
- **Settings**: Profile, password, 2FA, admin users, notifications, appearance

## 🎨 Design System

### Colors
- **Primary Black**: `#080808`
- **Charcoal**: `#121212`
- **Dark Grey**: `#1E1E1E`
- **White**: `#FFFFFF`
- **Brand Purple**: `#8B5CF6`
- **Purple Light**: `#A78BFA`
- **Purple Dark**: `#7C3AED`
- **Lavender**: `#EDE9FE`

### Typography
- **Display**: Space Grotesk
- **Body**: Inter

### Components
All UI components in `src/components/ui/` follow consistent patterns:
- `Button` - Multiple variants (primary, secondary, outline, ghost, text)
- `Input` / `Textarea` - With validation states
- `Card` - Multiple variants (default, elevated, outlined)
- `Badge` - Status indicators

## 📦 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Environment Variables for Production

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-production-secret"
RESEND_API_KEY="re_..."
EMAIL_FROM="Optic Reach <noreply@yourdomain.com>"
ADMIN_EMAIL_RECIPIENT="contact.opticreach@gmail.com"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
```

### Database Migration

```bash
npm run db:migrate deploy
```

## 🔧 Configuration

### Tailwind Customization

Edit `tailwind.config.ts` for:
- Custom colors
- Animations
- Font families
- Spacing scale

### Next.js Configuration

Edit `next.config.ts` for:
- Image optimization
- Experimental features
- Headers/rewrites

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

## 📄 License

MIT License - feel free to use for your own projects.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and type checks
5. Submit a pull request

## 📞 Support

For questions or support, contact: contact.opticreach@gmail.com

---

Built with ❤️ by the Optic Reach team