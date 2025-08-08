# User Dashboard - Interactive User Management

A modern, interactive Angular 19 application that demonstrates advanced features including state management, custom directives, observables, Angular Material, and animations.

## 🚀 Features

### Core Functionality

- **User List with Pagination**: Displays users in a responsive grid with pagination
- **User Details Page**: Comprehensive user information display
- **Search by ID**: Instant search functionality in the header
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Technical Features

- **NgRx State Management**: Complete state management for users, loading states, and search
- **Custom Directives**: Hover effects and UI enhancements
- **RxJS Observables**: Reactive programming for all async operations
- **Angular Material**: Modern UI components and theming
- **Animations**: Smooth transitions and list animations
- **TypeScript Best Practices**: Strong typing and clean code structure

### User Experience

- **Loading Indicators**: Visual feedback for all network requests
- **Error Handling**: Graceful error states with retry functionality
- **Smooth Animations**: Page transitions and list item animations
- **Modern UI**: Beautiful Material Design interface

## 🛠️ Technology Stack

- **Angular 19**: Latest version with standalone components
- **NgRx**: State management with actions, reducers, effects, and selectors
- **Angular Material**: UI component library
- **RxJS**: Reactive programming library
- **TypeScript**: Strongly typed JavaScript
- **SCSS**: Advanced CSS preprocessing

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd user-dashboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

## 🏗️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/           # Header with search functionality
│   │   ├── user-card/        # Individual user card component
│   │   ├── user-list/        # Paginated user list
│   │   └── user-details/     # User details page
│   ├── directives/
│   │   └── hover-effect/     # Custom hover directive
│   ├── models/
│   │   └── user.model.ts     # TypeScript interfaces
│   ├── services/
│   │   └── user.service.ts   # API service layer
│   ├── shared/
│   │   └── loading/          # Loading component
│   └── store/
│       ├── actions/          # NgRx actions
│       ├── effects/          # NgRx effects
│       ├── models/           # State interfaces
│       ├── reducers/         # NgRx reducers
│       └── selectors/        # NgRx selectors
```

## 🔧 API Integration

The application integrates with the DummyJSON API:

- **User List**: `GET https://dummyjson.com/users?limit={number}&skip={number}`
- **User Details**: `GET https://dummyjson.com/users/{id}`

## 🎨 Features in Detail

### State Management (NgRx)

- **Actions**: Define all possible state changes
- **Reducers**: Pure functions that handle state transitions
- **Effects**: Handle side effects like API calls
- **Selectors**: Efficiently extract data from state

### Custom Directives

- **HoverEffectDirective**: Adds smooth hover animations to elements
- Configurable scale and shadow effects
- Automatic transition management

### Animations

- **List Animations**: Staggered entrance animations for user cards
- **Page Transitions**: Smooth fade-in effects
- **Loading States**: Animated loading indicators

### Responsive Design

- **Mobile-First**: Optimized for all screen sizes
- **Grid Layout**: Responsive CSS Grid for user cards
- **Flexible Components**: Adapt to different viewport sizes

## 🚀 Deployment

### Build for Production

```bash
ng build --configuration production
```

### Deploy to GitHub Pages

1. Add to `angular.json`:
   ```json
   "baseHref": "/user-dashboard/"
   ```
2. Build and deploy:
   ```bash
   ng build --configuration production
   npx angular-cli-ghpages --dir=dist/user-dashboard
   ```

## 🧪 Testing

```bash
# Unit tests
ng test

# End-to-end tests
ng e2e
```

## 📝 Code Quality

- **TypeScript**: Strong typing throughout the application
- **ESLint**: Code linting and formatting
- **Prettier**: Consistent code formatting
- **Comments**: Comprehensive documentation in code

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **DummyJSON**: For providing the API endpoints
- **Angular Team**: For the amazing framework
- **Material Design**: For the design system
- **NgRx Team**: For state management solutions

---

**Built with ❤️ using Angular 19 and modern web technologies**
