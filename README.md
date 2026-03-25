# Kathirvel - Software Engineer Portfolio

A modern, responsive, and elegant dark-themed portfolio website built to showcase my professional experience, skills, and featured projects. 

## 🚀 Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Pure CSS with Custom Properties (Dark Theme)
- **Icons:** Lucide React
- **Email Integration:** EmailJS (@emailjs/browser)

## 🔐 Environment Variables Setup

This project uses EmailJS for the contact form. To ensure security, credentials are not hardcoded.

1. Create a `.env` file in the root directory (this file is git-ignored).
2. Copy the contents from `.env.example` or use the template below:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> **Note:** Never commit your `.env` file to version control.

## 🛠️ Local Development Setup

To run this project locally, follow these steps:

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd PortfolioAntigravity
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   - Create your `.env` file as detailed in the Environment Setup section above.

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173` (or the next available port).

## 🌍 Deployment Instructions (Vercel/Netlify)

When deploying this application:
1. Connect your GitHub repository to your hosting provider.
2. In your hosting dashboard (e.g., Vercel, Netlify), navigate to the **Environment Variables** settings.
3. Add the three required variables:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
4. Deploy the application! Since `.env` is ignored, this ensures your keys remain secure in production.

## 📝 Features

- Fully responsive modern dark UI (Flexbox/Grid layouts).
- Smooth scroll navigation & micro-animations.
- Experience & Education timelines.
- Real-time contact form integrated via EmailJS.
