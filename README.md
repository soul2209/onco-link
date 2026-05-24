# OncoLink - Cancer Support & Community Platform

A comprehensive supportive platform for cancer patients and survivors featuring health tracking, AI-powered support chat, community matching, and curated resources.

## 🎯 Features

### 1. **Landing Page**
- Beautiful, welcoming homepage showcasing all features
- Quick CTA for sign-up and learning more
- Feature cards with icons and descriptions
- Fully responsive design with warm, supportive colors

### 2. **Authentication & User Management**
- Supabase-powered authentication with email/password
- Auto-profile creation on signup
- Secure session management with middleware
- Protected routes and auth callback handling

### 3. **Dashboard**
- Personalized welcome and quick action cards
- Overview of check-ins, community connections, and saved resources
- Navigation sidebar with all main features
- Mobile-responsive layout

### 4. **Health Check-in Tracking**
- Daily mood, energy level, and pain tracking (with visual ratings)
- Symptom selection from 8 common symptoms
- Optional notes for additional context
- Data visualization with 14-day trends:
  - Mood & energy line chart
  - Pain level bar chart
- Full health history stored in database

### 5. **AI Support Chat**
- Compassionate mock AI assistant for support conversations
- Multi-chat support with conversation history
- Intelligent responses based on keywords (fatigue, pain, anxiety, etc.)
- Chat sidebar showing all conversations
- New conversation creation

### 6. **Community Matching**
- View simulated community profiles of other cancer patients
- Swipe-style interface (Connect/Pass)
- Profile information includes:
  - Cancer type and stage
  - Treatment type
  - Years since diagnosis
  - Bio and interests
- Saved matches list
- Demo profiles with diverse cancer types

### 7. **Resource Library**
- Curated, categorized educational resources
- 8 demo resources across categories:
  - Education
  - Treatment
  - Wellness
  - Mental Health
  - Support
  - Recovery
  - Community
- Search functionality
- Category filtering
- Bookmark/save resources for later

### 8. **Dashboard Navigation**
- Mobile-responsive sidebar with main navigation
- Quick access to all features
- User profile display
- Sign out functionality
- Smooth transitions and animations

## 🗄️ Database Schema

### Tables
- **profiles**: User profile information (name, email, cancer type, bio, etc.)
- **health_checkins**: Daily health tracking data (mood, energy, pain, symptoms, notes)
- **community_profiles**: User information for community matching
- **community_matches**: Tracked connections between users
- **chats**: Conversation sessions with AI assistant
- **messages**: Individual messages in chats (user and assistant)
- **resources**: Educational resources library
- **bookmarks**: Saved resources per user

All tables feature:
- Row Level Security (RLS) for privacy
- UUID primary keys
- Automatic timestamps
- Proper foreign key relationships

## 🔒 Security Features

- Row Level Security (RLS) on all tables
- User-scoped data access (users can only see their own data)
- Encrypted passwords with Supabase auth
- Secure session management via middleware
- Protected routes with auth checks
- CORS-safe API design

## 🎨 Design System

### Color Palette
- **Primary**: Teal/Blue (#3b82f6) - trust and healthcare
- **Accent**: Cyan (#0891b2) - health and wellness
- **Background**: Light neutral (#f9fafb)
- **Foreground**: Dark blue-gray (#1e293b)

### Typography
- **Font Family**: Geist (modern, clean)
- **Headings**: Bold, text-balanced for optimal line breaks
- **Body**: 14px minimum, 1.4-1.6 line height

### Components
- shadcn/ui card system
- Recharts for data visualization
- Lucide React icons
- Tailwind CSS for styling
- Framer Motion for animations (available)

## 🚀 Getting Started

### Installation
```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local

# Run dev server
pnpm dev
```

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### First Steps
1. Visit http://localhost:3000
2. Sign up for an account
3. Fill in your health check-in
4. Explore the community matching
5. Chat with the AI assistant
6. Save your favorite resources

## 📁 Project Structure

```
app/
├── page.tsx                 # Landing page
├── auth/
│   ├── login/page.tsx      # Login page
│   ├── sign-up/page.tsx    # Sign-up page
│   ├── callback/route.ts   # Auth callback
│   └── error/page.tsx      # Auth error page
├── dashboard/
│   ├── page.tsx            # Main dashboard
│   ├── health/page.tsx     # Health check-in
│   ├── chat/page.tsx       # AI support chat
│   ├── community/page.tsx  # Community matching
│   └── resources/page.tsx  # Resource library
├── layout.tsx              # Root layout
└── globals.css             # Global styles

components/
├── dashboard-layout.tsx    # Dashboard wrapper with navigation
└── ui/                     # shadcn/ui components

lib/
├── supabase/
│   ├── client.ts          # Browser client
│   ├── server.ts          # Server client
│   ├── proxy.ts           # Session proxy
│   └── queries.ts         # Database queries
├── mock-ai-responses.ts    # AI response templates
└── utils.ts               # Utility functions

middleware.ts              # Next.js middleware for auth
```

## 🧠 AI Assistant

The AI assistant uses keyword-based responses to provide supportive guidance on:
- **Fatigue Management**: Exercise, hydration, and rest advice
- **Pain Management**: Pain relief options and tracking suggestions
- **Anxiety Support**: Mindfulness and grounding techniques
- **Nausea Relief**: Dietary adjustments and medication options
- **Emotional Support**: Community connection and hope reinforcement

Responses are personalized and compassionate, with default fallback responses for any topic.

## 📊 Data Visualization

- **Health Trends**: Line charts showing 14-day mood and energy patterns
- **Pain Analytics**: Bar charts visualizing pain levels over time
- **Profile Stats**: Overview cards for check-ins, community connections, and saved resources

## 🔄 API Endpoints

- `POST /api/health/checkins` - Create health check-in
- `GET /api/health/checkins` - Retrieve user check-ins
- `POST /api/chats` - Create new chat
- `GET /api/chats` - List user chats
- `POST /api/messages` - Add message to chat
- `GET /api/messages/:chatId` - Get chat messages
- `POST /api/bookmarks` - Bookmark a resource
- `DELETE /api/bookmarks/:resourceId` - Remove bookmark

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (React)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **HTTP**: Supabase JS client

## 📱 Responsive Design

- Mobile-first approach
- Tablet optimization
- Desktop enhancements
- Touch-friendly interfaces
- Sidebar navigation collapses on mobile

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly
- Text-balance for optimal readability

## 🚦 Future Enhancements

- Integration with real AI models (OpenAI, Claude)
- Video calls between matched community members
- Medication tracking and reminders
- Doctor appointment scheduling
- Integration with wearable health devices
- Real-time notifications
- Mobile app version
- Multi-language support
- Advanced analytics dashboard

## 📝 License

OncoLink is built with compassion for cancer patients and survivors. All code is proprietary and intended for supportive healthcare purposes.

## 💝 Contributing

This platform is built with cancer patients in mind. If you'd like to contribute resources, ideas, or improvements, please reach out.

---

**OncoLink - Supporting you on your cancer journey** ❤️
