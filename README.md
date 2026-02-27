# Hidra Sistemas Platform

## Enterprise-Grade Multi-Product Technology Platform

### Overview

Hidra Sistemas is a production-ready full-stack platform for enterprise technology solutions including ERP, CRM, PDV (POS), SaaS platforms, streaming systems, and business automation.

### Tech Stack

#### Frontend

- **Next.js 14** (App Router)
- **TypeScript** ready
- **TailwindCSS** for styling
- **shadcn/ui** component library
- **Framer Motion** for animations
- **Next Themes** for dark mode

#### Backend

- **Next.js API Routes**
- **Prisma ORM**
- **MongoDB** (production-ready, can swap to PostgreSQL)
- Modular service architecture
- RESTful API design

#### Authentication

- **NextAuth.js v4**
- Google OAuth provider configured
- Database session strategy
- Secure JWT handling
- Multi-provider ready

#### DevOps & Quality

- **ESLint** for code linting
- **Prettier** for code formatting
- **Husky** for git hooks
- **lint-staged** for pre-commit checks
- Production-ready configurations

### Features

- 🌐 Modern landing page with glassmorphism effects
- 🔐 Google Social Login integration
- 📊 Enterprise-grade architecture
- 🎨 Dark theme with premium aesthetics
- ⚡ Framer Motion animations
- 📱 Fully responsive design
- 📧 Contact form with database storage
- 🔒 Secure authentication flow

### Getting Started

#### Prerequisites

- Node.js 18+
- Yarn package manager
- MongoDB running locally or connection string

#### Installation

```bash
# Install dependencies
yarn install

# Set up environment variables
cp .env.example .env
# Edit .env with your credentials

# Generate Prisma Client
yarn prisma:generate

# Push database schema
yarn prisma:push

# Run development server
yarn dev
```

#### Environment Variables

Create a `.env` file with:

```env
DATABASE_URL="mongodb://localhost:27017/hidra_sistemas"
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
NEXT_PUBLIC_BASE_URL=http://localhost:3000
CORS_ORIGINS=*
```

#### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create OAuth 2.0 Client ID
3. Add authorized JavaScript origins:
   - `http://localhost:3000`
   - Your production URL
4. Add authorized redirect URIs:
   - `http://localhost:3000/auth/google`
   - Your production URL + `/auth/google`

### Project Structure

```
/app
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/  # NextAuth routes
│   │   ├── contact/              # Contact form API
│   │   └── [[...path]]/          # Catch-all API routes
│   ├── page.js               # Landing page
│   ├── layout.js             # Root layout
│   └── globals.css           # Global styles
├── components/
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── auth.js               # NextAuth configuration
│   ├── prisma.js             # Prisma client
│   └── utils.js              # Utility functions
├── prisma/
│   └── schema.prisma         # Database schema
├── .husky/                   # Git hooks
└── package.json
```

### Available Scripts

```bash
# Development
yarn dev                 # Start development server

# Production
yarn build              # Build for production
yarn start              # Start production server

# Database
yarn prisma:generate    # Generate Prisma Client
yarn prisma:push        # Push schema to database
yarn prisma:studio      # Open Prisma Studio

# Code Quality
yarn lint               # Run ESLint
yarn format             # Format code with Prettier
```

### Architecture Highlights

#### Multi-Tenant Ready

- Database schema supports multi-tenancy
- Scalable service architecture
- API-first design

#### Security

- NextAuth.js for authentication
- Secure session handling
- Environment-based configuration
- CORS protection

#### Performance

- Next.js App Router for optimal performance
- Image optimization
- Code splitting
- Server-side rendering where beneficial

#### Scalability

- Modular architecture
- Prisma ORM for database flexibility
- Cloud-native ready
- Microservices-ready structure

### Product Sections

1. **ERP Systems** - Complete enterprise resource planning
2. **CRM Platforms** - Advanced customer relationship management
3. **PDV (POS)** - Modern point of sale systems
4. **Player Platform** - Streaming system (player.action)
5. **Vertical Systems** - Specialized solutions (barbershops, retail)
6. **Business Automation** - Intelligent process automation

### Deployment

The platform is ready for deployment to:

- Vercel (recommended for Next.js)
- AWS
- Google Cloud Platform
- Azure
- Any Node.js hosting

### License

Proprietary - Hidra Sistemas

### Contact

For more information:

- Email: contato@hidrasistemas.com.br
- Website: hidrasistemas.com.br

---

Built with ❤️ by Hidra Sistemas Team
