# Envilo 🔐

> Your secure solution for managing environment variables across projects

Envilo is a modern web application built with Next.js that provides a secure, centralized platform for storing, managing, and protecting your environment variables with military-grade encryption.

## ✨ Features

- 🔒 **Secure Storage** - Environment variables encrypted using industry-standard algorithms
- 🔑 **Access Control** - Fine-grained permissions for team members
- 📜 **Version Control** - Track changes and maintain history of configurations
- 🌍 **Multiple Environments** - Manage development, staging, and production separately
- ☁️ **Cloud Integration** - Seamless integration with popular cloud platforms and CI/CD pipelines
- 🌙 **Dark Mode** - Beautiful light and dark theme support
- 📱 **Responsive Design** - Works perfectly on desktop and mobile devices
- 📧 **Contact Form** - Integrated email functionality for user inquiries

## 🚀 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Email**: [EmailJS](https://www.emailjs.com/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)

## 📁 Project Structure

```
envilo/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── navbar.tsx         # Navigation component
│   ├── Footer.tsx         # Footer with contact form
│   ├── about.tsx          # About section
│   ├── theme-provider.tsx # Theme context provider
│   └── providers.tsx      # App providers wrapper
├── models/               # Data models
│   ├── env.model.tsx     # Environment variable model
│   └── user.model.tsx    # User model
├── public/              # Static assets
└── tailwind.config.js   # Tailwind configuration
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Shreyas-prog108/envilo.git
   cd envilo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # EmailJS Configuration
   NEXT_PUBLIC_EMAIL_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAIL_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAIL_PUBLIC_KEY=your_public_key

   # NextAuth Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_secret_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Features Overview

### 🔐 Security First
- Military-grade encryption for all stored environment variables
- Secure access control with role-based permissions
- Audit logging for all changes and access

### 🌟 User Experience
- **Dark/Light Mode**: Toggle between beautiful themes
- **Responsive Design**: Optimized for all screen sizes
- **Smooth Animations**: Powered by Framer Motion
- **Intuitive Interface**: Clean and modern design

### 📧 Contact Integration
- Built-in contact form with EmailJS integration
- Real-time notifications for form submissions
- User session management with NextAuth

## 🔧 Configuration

### Theme Configuration
The app supports both light and dark modes with automatic system preference detection:

```typescript
// Theme is managed through React Context
const { isDark, toggleTheme } = useTheme();
```

### Tailwind Dark Mode
Dark mode is configured using Tailwind's class-based approach:

```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  // ... other config
}
```

## 📱 Responsive Design

Envilo is fully responsive and works across all devices:

- **Mobile First**: Optimized for mobile devices
- **Tablet Friendly**: Adapted layouts for tablet screens
- **Desktop Ready**: Full-featured desktop experience

## 🚀 Deployment

### Deploy on Vercel (Recommended)

1. **Connect your GitHub repository** to [Vercel](https://vercel.com)
2. **Configure environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy your app

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) team for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icons
- [Framer Motion](https://www.framer.com/motion/) for smooth animations

## 📞 Support

If you have any questions or need help, please:

- 📧 Use the contact form in the app
- 🐛 [Open an issue](https://github.com/Shreyas-prog108/envilo/issues)
- 💬 Start a [discussion](https://github.com/Shreyas-prog108/envilo/discussions)

---

<div align="center">
  <p>Made with ❤️ for developers who take security seriously</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>