# Markdown Previewer Pro 📝

A professional, feature-rich markdown editor and previewer with real-time preview capabilities, built for modern web browsers. Perfect for writers, developers, and content creators who demand both power and simplicity.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-2.0.0-green.svg)
![Performance](https://img.shields.io/badge/lighthouse-95%2B-brightgreen.svg)

## 🚀 Features

### Core Functionality
- ✅ **Real-time markdown preview** with instant rendering
- ✅ **GitHub-flavored markdown** support with full syntax compatibility
- ✅ **Multiple export formats** (MD, HTML, PDF)
- ✅ **Dark/Light theme** with system preference detection
- ✅ **Mobile-first responsive design** for all devices
- ✅ **Offline functionality** with service worker caching

### Advanced Features
- 📊 **Document analytics** - word count, reading time, readability analysis
- 📋 **Professional templates** - blog posts, README files, documentation
- 🔍 **Find & replace** with regex support
- 📁 **Recent files management** with quick access
- 🎯 **Zen mode** for distraction-free writing
- 📈 **Performance monitoring** with Core Web Vitals tracking
- 🔗 **SEO optimization** with automatic meta tag generation

### User Experience
- ⚡ **Lightning fast** performance (<2s load time)
- 🎨 **Beautiful UI** with smooth animations
- ♿ **Accessibility compliant** (WCAG AA)
- 📱 **PWA support** - installable as native app
- 🔧 **Highly customizable** - font sizes, layouts, preferences
- 💡 **Smart insights** - writing tips and content analysis

## 📦 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm or yarn package manager
- Modern web browser

### Installation & Setup

```bash
# Clone the repository
git clone https://github.com/Jay3Chauhan/Markdown-Previewer.git
cd Markdown-Previewer

# Install dependencies
npm install

# Copy environment configuration
cp .env.example .env

# (Optional) Edit .env to customize port and other settings
# Default port is 5173

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173` (or your configured port)

### Environment Configuration

This project uses environment variables for configuration. See [ENV_CONFIG.md](ENV_CONFIG.md) for detailed documentation.

**Quick configuration:**
- Copy `.env.example` to `.env`
- Edit `.env` to change port, host, and other settings
- Restart dev server after changes

**Common configurations:**
```env
# Change development port
VITE_PORT=3000

# Expose server on network
VITE_HOST=0.0.0.0

# Customize app metadata
VITE_APP_TITLE="My Markdown Editor"
```

For complete environment variable documentation, see [ENV_CONFIG.md](ENV_CONFIG.md)

## 🛠️ Usage

### Basic Operations

1. **Create Document**: Start typing or choose from professional templates
2. **Real-time Preview**: See your markdown rendered instantly in split-pane view
3. **Export Options**: Download as Markdown, HTML, or PDF
4. **Theme Switching**: Toggle between light/dark modes or use system preference

### Advanced Features

#### Document Analytics
Access comprehensive writing insights including:
- Word count and character analysis
- Reading time estimation
- Readability scoring
- Content structure analysis

#### Templates
Choose from professional templates:
- Blog posts with SEO optimization
- Technical documentation
- README files for projects
- Meeting notes and proposals
- Task lists and project plans

#### Zen Mode
Enter distraction-free writing mode:
- Hide all UI elements except editor
- Focus on content creation
- Floating controls for essential functions
- Smooth transitions and animations

## 🎨 Customization

### Theme Configuration
Customize the appearance in `src/index.css`:

```css
:root {
  --background: oklch(0.98 0.01 240);
  --foreground: oklch(0.2 0.02 240);
  --primary: oklch(0.4 0.15 240);
  --accent: oklch(0.65 0.15 45);
  /* ... additional color variables */
}
```

### Editor Settings
- Font size adjustment (12px - 18px)
- Layout preferences (split, editor-only, preview-only)
- Table of contents visibility
- Word wrap options

## 📈 Performance

The application is optimized for maximum performance:

- **Lighthouse Score**: 95+ across all metrics
- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **First Input Delay**: <100ms
- **Cumulative Layout Shift**: <0.1

### Optimization Features
- Code splitting for faster initial loads
- Lazy loading of components
- Service worker caching
- Image optimization
- CSS and JavaScript minification

## 🔍 SEO Features

### Automatic Optimization
- Meta title and description generation
- Open Graph tags for social sharing
- Twitter Card metadata
- Structured data markup (Schema.org)
- Canonical URL management

### Content Analysis
- Keyword extraction and density analysis
- Reading level assessment
- Content structure optimization
- Social media preview generation

## ♿ Accessibility

Full WCAG AA compliance with:
- Keyboard navigation support
- Screen reader optimization
- High contrast mode
- Focus indicators
- Semantic HTML structure
- Alt text for all images

## 📱 Progressive Web App

Install as a native app with:
- Offline functionality
- App-like experience
- Home screen installation
- Background sync capabilities
- Push notifications (coming soon)

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS with custom theme system
- **UI Components**: Radix UI with shadcn/ui
- **Animations**: Framer Motion
- **Build Tool**: Vite
- **Markdown Processing**: react-markdown with remark-gfm
- **Syntax Highlighting**: rehype-highlight

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── MarkdownEditor/ # Editor component
│   ├── MarkdownPreview/# Preview component
│   └── ...
├── contexts/           # React contexts for state management
├── hooks/              # Custom React hooks
├── services/           # Business logic and API calls
├── styles/             # CSS and theme files
└── utils/              # Utility functions
```

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run end-to-end tests
npm run test:e2e
```

## 🚀 Deployment

### Build Optimization
```bash
# Production build with optimizations
npm run build

# Analyze bundle size
npm run build:analyze
```

### Hosting Recommendations
- **Static Hosting**: Vercel, Netlify, GitHub Pages
- **CDN**: Cloudflare for global distribution
- **PWA**: Ensure HTTPS for service worker functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Maintain accessibility standards
- Write meaningful commit messages
- Add tests for new features
- Update documentation

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled UI primitives
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [react-markdown](https://github.com/remarkjs/react-markdown) - Markdown processing
- [Phosphor Icons](https://phosphoricons.com/) - Icon library

## 📊 Analytics & Performance

Track your usage with built-in analytics:
- Document creation patterns
- Feature usage statistics
- Performance metrics
- User engagement insights

## 🔮 Roadmap

- [ ] Real-time collaboration
- [ ] Cloud synchronization
- [ ] Plugin system
- [ ] Advanced export options
- [ ] AI-powered writing assistance
- [ ] Multi-language support

---

**Made with ❤️ for the markdown community**

For support, feature requests, or bug reports, please [open an issue](https://github.com/username/markdown-previewer-pro/issues).