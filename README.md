# Elixir Education Ecosystem

A comprehensive MERN stack application for Elixir Education Group - a dual-brand education platform featuring competitive exam coaching (Institute) and international schooling (School).

## 🎯 Project Overview

This system handles lead generation, content management, analytics, and provides an exceptional user experience across all devices for both:
- **Elixir Institute**: JEE & NEET coaching
- **Elixir School**: International education (CBSE, IB, IGCSE)

## 🚀 Features

### Public Features
- **Gateway Split View**: Choose between Institute and School
- **Responsive Design**: Mobile-first approach
- **Inquiry Forms**: Multi-step forms with validation
- **Course Information**: Detailed course listings
- **Faculty Profiles**: Expert faculty showcase
- **Topper Gallery**: Success stories
- **Testimonials**: Student and parent feedback

### Admin Features
- **Dashboard**: Analytics and overview
- **Inquiry Management**: Lead tracking and management
- **Content Management**: Courses, faculty, testimonials
- **User Management**: Role-based access control
- **Analytics**: Detailed reports and insights
- **Export Functionality**: CSV exports

## 🛠️ Technology Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Query** for data fetching
- **React Hook Form** with Yup validation
- **Zustand** for state management
- **React Hot Toast** for notifications

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** authentication
- **Nodemailer** for emails
- **Cloudinary** for image uploads
- **Express Validator** for validation
- **Rate Limiting** and security middleware

## 📁 Project Structure

```
elixir-education-ecosystem/
├── elixir-backend/          # Node.js API server
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   ├── utils/          # Utility functions
│   │   └── config/         # Configuration files
│   ├── server.js           # Entry point
│   └── package.json
├── elixir-frontend/         # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API services
│   │   ├── store/          # State management
│   │   └── styles/         # CSS files
│   ├── public/
│   └── package.json
└── package.json            # Root package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd elixir-education-ecosystem
   ```

2. **Install dependencies**
   ```bash
   npm run install-deps
   ```

3. **Environment Setup**
   
   **Backend (.env)**
   ```bash
   cd elixir-backend
   cp .env.example .env
   # Edit .env with your configuration
   ```

   **Frontend (.env)**
   ```bash
   cd elixir-frontend
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the application**
   ```bash
   # From root directory
   npm run dev
   ```

   This will start:
   - Backend server on http://localhost:5000
   - Frontend application on http://localhost:3000

### Individual Services

**Backend only:**
```bash
cd elixir-backend
npm run dev
```

**Frontend only:**
```bash
cd elixir-frontend
npm run dev
```

## 🔧 Configuration

### Backend Environment Variables

```env
# Server
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/elixir_education

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=noreply@elixireducation.com
ADMIN_EMAIL=admin@elixireducation.com

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend Environment Variables

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Elixir Education Group
```

## 📊 Database Schema

### Key Models
- **User**: Admin users with role-based permissions
- **Inquiry**: Student inquiries with tracking
- **Course**: Course information for both brands
- **Faculty**: Faculty profiles and details
- **Topper**: Success stories and achievements
- **Testimonial**: Student and parent feedback

## 🔐 Authentication & Authorization

- JWT-based authentication
- Role-based access control (Super Admin, Admin, Counselor, Content Editor)
- Protected routes for admin panel
- Session management with automatic logout

## 📱 API Endpoints

### Public Routes
- `POST /api/inquiries/inquiry` - Submit inquiry
- `GET /api/courses/:brand` - Get courses by brand
- `GET /api/faculty/:brand` - Get faculty by brand
- `GET /api/testimonials/:brand` - Get testimonials

### Admin Routes (Protected)
- `GET /api/admin/inquiries` - Get all inquiries
- `PUT /api/admin/inquiries/:id` - Update inquiry
- `POST /api/admin/inquiries/:id/notes` - Add note
- `GET /api/admin/inquiries/export/csv` - Export CSV

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Framer Motion integration
- **Loading States**: Skeleton screens and spinners
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time validation with helpful messages
- **Accessibility**: WCAG compliant components

## 🚀 Deployment

### Backend (Render/Railway)
1. Connect your repository
2. Set environment variables
3. Deploy with build command: `npm install`
4. Start command: `npm start`

### Frontend (Vercel/Netlify)
1. Connect your repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Set environment variables

### Database (MongoDB Atlas)
1. Create a free cluster
2. Create database user
3. Whitelist IP addresses
4. Get connection string

## 🧪 Testing

```bash
# Backend tests
cd elixir-backend
npm test

# Frontend tests
cd elixir-frontend
npm test
```

## 📈 Performance Optimization

- **Code Splitting**: Automatic route-based splitting
- **Image Optimization**: Cloudinary integration
- **Caching**: React Query for data caching
- **Bundle Analysis**: Webpack bundle analyzer
- **Lazy Loading**: Component lazy loading

## 🔒 Security Features

- **Helmet**: Security headers
- **Rate Limiting**: API rate limiting
- **Input Validation**: Server-side validation
- **CORS**: Cross-origin resource sharing
- **JWT**: Secure token-based authentication
- **Password Hashing**: bcrypt for password security

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions:
- Email: support@elixireducation.com
- Documentation: [Link to docs]
- Issues: [GitHub Issues]

## 🎯 Roadmap

- [ ] Mobile app development
- [ ] Payment gateway integration
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] WhatsApp integration
- [ ] Video calling for consultations
- [ ] Student portal
- [ ] Parent portal

---

Built with ❤️ for Elixir Education Group