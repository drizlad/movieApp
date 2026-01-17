# Codebase Documentation

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Architecture](#architecture)
5. [Key Concepts](#key-concepts)
6. [Component Architecture](#component-architecture)
7. [State Management](#state-management)
8. [Routing](#routing)
9. [Styling](#styling)
10. [API Integration](#api-integration)
11. [Development Workflow](#development-workflow)
12. [Common Patterns](#common-patterns)

---

## 🎬 Project Overview

**tMovies** is a React-based movie and TV series browsing application that allows users to:
- Browse popular and top-rated movies and TV shows
- Search for specific content
- View detailed information about movies/TV shows
- Watch trailers in a modal overlay
- Switch between dark and light themes

The app fetches data from **The Movie Database (TMDB) API** and presents it in a modern, responsive interface.

---

## 🛠 Technology Stack

### Core Technologies
- **React 18.2.0** - UI library
- **TypeScript 4.9.3** - Type safety
- **Vite 4.0.0** - Build tool and dev server

### State Management & Data Fetching
- **Redux Toolkit (RTK Query)** - API state management and data fetching
- **React Context API** - Global app state (theme, video modal, sidebar)

### Routing
- **React Router DOM 6.6.2** - Client-side routing

### UI & Styling
- **Tailwind CSS 3.2.4** - Utility-first CSS framework
- **Framer Motion 11.0.5** - Animation library
- **React Icons 4.7.1** - Icon library
- **Swiper 8.4.7** - Carousel/slider component

### Utilities
- **clsx** + **tailwind-merge** - Conditional class name utilities
- **lodash.throttle** - Performance optimization
- **react-lazy-load-image-component** - Image lazy loading
- **react-loading-skeleton** - Loading placeholders

### Analytics & Monetization
- **React GA4** - Google Analytics
- **@ctrl/react-adsense** - Google AdSense integration

---

## 📁 Project Structure

```
movie-app/
├── public/                 # Static assets
│   ├── favicon.ico
│   ├── logo-dark.png
│   ├── logo-light.png
│   └── ads.txt
├── src/
│   ├── assets/            # Images, SVGs
│   ├── common/            # Reusable components
│   │   ├── Error/
│   │   ├── Footer/
│   │   ├── Header/
│   │   ├── Image/
│   │   ├── Loader/
│   │   ├── Logo/
│   │   ├── MovieCard/
│   │   ├── Poster/
│   │   ├── Section/
│   │   ├── SideBar/
│   │   ├── ThemeMenu/
│   │   ├── VideoModal/
│   │   └── index.ts       # Barrel exports
│   ├── constants/         # App constants
│   │   └── index.ts       # Navigation links, sections, themes
│   ├── context/           # React Context providers
│   │   ├── globalContext.tsx
│   │   └── themeContext.tsx
│   ├── hooks/             # Custom React hooks
│   │   ├── useMotion.ts
│   │   ├── useOnClickOutside.ts
│   │   └── useOnKeyPress.ts
│   ├── pages/             # Page components
│   │   ├── Catalog/       # Browse movies/TV
│   │   ├── Detail/         # Movie/TV detail page
│   │   ├── Home/          # Homepage
│   │   └── NotFound/      # 404 page
│   ├── services/          # API services
│   │   └── TMDB.ts        # RTK Query API setup
│   ├── styles/            # Shared style constants
│   │   └── index.ts
│   ├── utils/             # Utility functions
│   │   ├── config.ts      # Environment variables
│   │   └── helper.ts      # Helper functions
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # App entry point
│   ├── index.css          # Global styles
│   ├── types.d.ts         # TypeScript type definitions
│   └── declaration.d.ts   # Additional type declarations
├── spec/                  # Feature specifications
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.cjs
├── vite.config.ts
└── vercel.json
```

---

## 🏗 Architecture

### Application Flow

```
main.tsx (Entry Point)
  └── BrowserRouter
      └── ApiProvider (RTK Query)
          └── ThemeProvider (Context)
              └── GlobalContextProvider (Context)
                  └── LazyMotion (Framer Motion)
                      └── App.tsx
                          ├── Header
                          ├── SideBar
                          ├── VideoModal
                          ├── Routes (Pages)
                          └── Footer
```

### Key Architectural Decisions

1. **Single Page Application (SPA)**: All navigation happens client-side
2. **Component-Based Architecture**: Reusable, composable components
3. **Context API for Global State**: Theme, video modal, sidebar state
4. **RTK Query for API Calls**: Automatic caching, loading states, error handling
5. **Lazy Loading**: Pages loaded on-demand for better performance
6. **Path Aliases**: `@/` maps to `src/` for cleaner imports

---

## 🔑 Key Concepts

### Path Aliases
The project uses `@/` as an alias for the `src/` directory:
- Configured in `vite.config.ts` and `tsconfig.json`
- Example: `import { API_KEY } from "@/utils/config"`

### Environment Variables
All environment variables must be prefixed with `VITE_`:
- `VITE_API_KEY` - TMDB API key
- `VITE_TMDB_API_BASE_URL` - TMDB API base URL
- `VITE_GA_MEASUREMENT_ID` - Google Analytics ID
- `VITE_GOOGLE_AD_CLIENT` - AdSense client ID
- `VITE_GOOGLE_AD_SLOT` - AdSense slot ID

Access via: `import.meta.env.VITE_VARIABLE_NAME`

### TypeScript Configuration
- Strict mode enabled
- Path aliases configured (`@/*` → `./src/*`)
- React JSX transform enabled
- ES modules

---

## 🧩 Component Architecture

### Component Categories

#### 1. **Common Components** (`src/common/`)
Reusable UI components used throughout the app:

- **Header**: Top navigation bar with logo, nav links, theme toggle
- **Footer**: Bottom footer with links
- **SideBar**: Mobile navigation sidebar
- **MovieCard**: Card component for displaying movies/TV shows with integrated watchlist button
- **Poster**: Large poster image component
- **Section**: Horizontal scrolling sections (Trending, Top Rated)
- **VideoModal**: Modal overlay for playing trailers
- **Loader**: Loading spinner component
- **Error**: Error display component
- **ThemeMenu**: Theme selection dropdown
- **Logo**: App logo component
- **Image**: Optimized image component with lazy loading
- **ScrollToTop**: Scroll to top on route change
- **WatchlistButton**: Toggle button for adding/removing items from watchlist (used in MovieCard and Detail pages)

#### 2. **Page Components** (`src/pages/`)
Top-level route components:

- **Home**: Landing page with hero section and content sections
- **Catalog**: Browse/search movies or TV shows
- **Detail**: Individual movie/TV show detail page
- **NotFound**: 404 error page

#### 3. **Page-Specific Components**
Components used only within specific pages:

- **Home/components**: Hero, HeroSlide
- **Catalog/components**: CatalogHeader, Search
- **Detail/components**: Casts, Genre, Videos

### Component Patterns

#### Barrel Exports
Common components are exported via `src/common/index.ts`:
```typescript
export { Header, Footer, MovieCard, ... } from "./Header";
```

#### Component Structure
Most components follow this structure:
```typescript
// Component file
import { ... } from "@/...";

interface ComponentProps {
  // Props interface
}

const Component = ({ prop1, prop2 }: ComponentProps) => {
  // Component logic
  return (
    // JSX
  );
};

export default Component;
```

---

## 🔄 State Management

### RTK Query (API State)
Located in `src/services/TMDB.ts`:

**API Setup:**
```typescript
export const tmdbApi = createApi({
  reducerPath: "tmdbApi",
  baseQuery: fetchBaseQuery({ baseUrl: TMDB_API_BASE_URL }),
  endpoints: (builder) => ({
    getShows: builder.query({ ... }),
    getShow: builder.query({ ... }),
  }),
});
```

**Usage:**
```typescript
const { data, isLoading, isError } = useGetShowsQuery({
  category: "movie",
  type: "popular",
  page: 1,
});
```

**Features:**
- Automatic caching
- Loading states (`isLoading`, `isFetching`)
- Error states (`isError`)
- Automatic refetching

### React Context (Global State)

#### ThemeContext (`src/context/themeContext.tsx`)
Manages theme state (Dark/Light):
- `theme`: Current theme
- `setTheme()`: Change theme
- `showThemeOptions`: Theme menu visibility
- Persists to localStorage

#### GlobalContext (`src/context/globalContext.tsx`)
Manages app-wide UI state:
- `showSidebar`: Sidebar visibility
- `videoId`: Currently playing video ID
- `isModalOpen`: Video modal state
- `getTrailerId()`: Fetch trailer ID from API

**Usage Pattern:**
```typescript
const { theme, setTheme } = useTheme();
const { showSidebar, setShowSidebar } = useGlobalContext();
```

### Local State
Components use `useState` for component-specific state that doesn't need to be shared.

---

## 🗺 Routing

### Route Configuration (`src/App.tsx`)

```typescript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/:category/:id" element={<Detail />} />
  <Route path="/:category" element={<Catalog />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

### Route Patterns

- `/` - Home page
- `/movie` - Movies catalog
- `/tv` - TV series catalog
- `/movie/:id` - Movie detail page
- `/tv/:id` - TV show detail page
- `*` - 404 page (catch-all)

### Route Parameters

- `category`: `"movie"` or `"tv"`
- `id`: TMDB ID of the movie/TV show

### Navigation

**Programmatic Navigation:**
```typescript
import { useNavigate } from "react-router-dom";
const navigate = useNavigate();
navigate("/movie/123");
```

**Link Navigation:**
```typescript
import { Link } from "react-router-dom";
<Link to="/movie/123">Movie Title</Link>
```

**Lazy Loading:**
All page components are lazy-loaded for better performance:
```typescript
const Home = lazy(() => import("./pages/Home"));
```

---

## 🎨 Styling

### Tailwind CSS
Primary styling framework using utility classes.

### Style Constants (`src/styles/index.ts`)
Reusable Tailwind class combinations:
- `maxWidth`: Main content container width
- `smallMaxWidth`: Smaller container width
- `mainHeading`: Large heading styles
- `paragraph`: Paragraph text styles
- `textColor`: Theme-aware text color
- `listItem`: List item styles
- `watchBtn`: Button styles

**Usage:**
```typescript
import { maxWidth, mainHeading } from "@/styles";
<div className={maxWidth}>...</div>
```

### Conditional Classes
Using `cn()` utility (combines `clsx` + `tailwind-merge`):
```typescript
import { cn } from "@/utils/helper";
<div className={cn("base-class", condition && "conditional-class")} />
```

### Dark Mode
Implemented via Tailwind's dark mode:
- Toggle adds/removes `dark` class on `<html>`
- Use `dark:` prefix for dark mode styles
- Example: `dark:bg-gray-800 bg-white`

### Responsive Design
Tailwind breakpoints:
- `xs:` - Extra small
- `sm:` - Small (640px+)
- `md:` - Medium (768px+)
- `lg:` - Large (1024px+)
- `xl:` - Extra large (1280px+)

---

## 🌐 API Integration

### TMDB API Service (`src/services/TMDB.ts`)

**Base Configuration:**
- Base URL: `https://api.themoviedb.org/3`
- API Key: From environment variable `VITE_API_KEY`

### API Endpoints

#### 1. Get Shows (List)
```typescript
useGetShowsQuery({
  category: "movie" | "tv",
  type?: "popular" | "top_rated",
  page?: number,
  searchQuery?: string,
  showSimilarShows?: boolean,
  id?: number,
})
```

**Endpoints Used:**
- `/{category}/{type}?api_key=...&page=...` - Popular/Top Rated
- `search/{category}?api_key=...&query=...&page=...` - Search
- `/{category}/{id}/similar?api_key=...` - Similar shows

#### 2. Get Show (Detail)
```typescript
useGetShowQuery({
  category: "movie" | "tv",
  id: number,
})
```

**Endpoint:**
- `/{category}/{id}?append_to_response=videos,credits&api_key=...`

**Response Includes:**
- Movie/TV show details
- Videos (trailers)
- Credits (cast & crew)

### Data Types

**IMovie Interface:**
```typescript
interface IMovie {
  id: string;
  poster_path: string;
  original_title: string;
  name: string;
  overview: string;
  backdrop_path: string;
}
```

---

## 🔧 Development Workflow

### Starting Development Server
```bash
npm run dev
```
Runs on `http://localhost:5173` (default Vite port)

### Building for Production
```bash
npm run build
```
Outputs to `dist/` directory

### Preview Production Build
```bash
npm run preview
```

### Environment Setup
1. Create `.env` file in project root
2. Add required variables:
   ```env
   VITE_API_KEY=your-api-key
   VITE_TMDB_API_BASE_URL=https://api.themoviedb.org/3
   ```
3. Restart dev server after creating/modifying `.env`

### Code Organization Principles

1. **Component Co-location**: Related files in same folder
2. **Barrel Exports**: Use `index.ts` for clean imports
3. **Path Aliases**: Use `@/` instead of relative paths
4. **Type Safety**: Define interfaces for all props and data
5. **Separation of Concerns**: 
   - Components: UI logic
   - Services: API calls
   - Utils: Helper functions
   - Context: Global state

---

## 📐 Common Patterns

### Loading States
```typescript
const { data, isLoading, isError } = useGetShowsQuery({...});

if (isLoading) return <Loader />;
if (isError) return <Error error="..." />;
```

### Error Handling
```typescript
import { getErrorMessage } from "@/utils/helper";
const errorMessage = getErrorMessage(error);
```

### Theme-Aware Styling
```typescript
const { theme } = useTheme();
const className = theme === "Dark" 
  ? "dark:bg-gray-800" 
  : "bg-white";
```

### Responsive Images
```typescript
import Image from "@/common/Image";
<Image 
  src={posterPath}
  alt={title}
  width={170}
  height={250}
  effect="zoomIn"
/>
```

### Animation with Framer Motion
```typescript
import { m } from "framer-motion";
<m.div
  variants={fadeDown}
  initial="hidden"
  animate="show"
>
  Content
</m.div>
```

### Custom Hooks Pattern
```typescript
// hooks/useMotion.ts
export const useMotion = () => {
  const fadeDown = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0 },
  };
  return { fadeDown };
};
```

### Context Provider Pattern
```typescript
// context/exampleContext.tsx
const Context = createContext({...});

export const Provider = ({ children }) => {
  const [state, setState] = useState();
  return (
    <Context.Provider value={{ state, setState }}>
      {children}
    </Context.Provider>
  );
};

export const useExample = () => useContext(Context);
```

---

## 🔍 Key Files Reference

### Entry Points
- `src/main.tsx` - App initialization, providers setup
- `src/App.tsx` - Main app component, routing

### Configuration
- `vite.config.ts` - Vite build configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.cjs` - Tailwind CSS configuration
- `src/utils/config.ts` - Environment variables

### Constants
- `src/constants/index.ts` - Navigation links, sections, themes
- `src/styles/index.ts` - Reusable style classes

### Types
- `src/types.d.ts` - Main type definitions
- `src/declaration.d.ts` - Additional declarations

---

## 🚀 Adding New Features

### Checklist for New Features

1. **Create Types** (if needed)
   - Add interfaces to `src/types.d.ts`

2. **Create Components**
   - Add to appropriate folder (`common/` or `pages/`)
   - Export via barrel file if reusable

3. **Add Routes** (if new page)
   - Add route in `src/App.tsx`
   - Lazy load the component

4. **Add Navigation** (if needed)
   - Add link to `src/constants/index.ts`
   - Update Header/Sidebar components

5. **Add State Management** (if needed)
   - Use Context API for global state
   - Use RTK Query for API calls
   - Use useState for local state

6. **Style Components**
   - Use Tailwind utility classes
   - Add reusable styles to `src/styles/index.ts` if needed

7. **Test**
   - Test on different screen sizes
   - Test dark/light themes
   - Test error states

---

## ✅ Best Practices for Development

### Testing Practices

#### Test as You Build
- **Test after each major step**, not just at the end
- Verify functionality works before moving to the next feature
- Test edge cases as you encounter them

#### Manual Testing Checklist
Before considering a feature complete, test:
- [ ] **Functionality**: Does it work as expected?
- [ ] **Responsive Design**: Test on mobile, tablet, and desktop
- [ ] **Theme Compatibility**: Test in both dark and light modes
- [ ] **Error States**: What happens when things go wrong?
- [ ] **Loading States**: Are loading indicators appropriate?
- [ ] **Browser Compatibility**: Test in Chrome, Firefox, Safari
- [ ] **Accessibility**: Can you navigate with keyboard only?

#### Testing Workflow
1. **Build incrementally**: Implement one feature at a time
2. **Test immediately**: After each feature, test it thoroughly
3. **Fix issues early**: Don't accumulate bugs
4. **Test edge cases**: Empty states, error states, boundary conditions
5. **Test user flows**: Complete user journeys, not just isolated features

#### Example Testing Approach
```typescript
// When adding a new feature:
// 1. Implement the feature
// 2. Test the happy path (normal usage)
// 3. Test error cases (API fails, invalid data)
// 4. Test edge cases (empty data, null values)
// 5. Test UI states (loading, success, error)
// 6. Test responsive design
// 7. Test theme compatibility
```

### Commit Message Guidelines

#### Commit Message Structure
Follow the conventional commits format for clear, descriptive messages:

```
<type>(<scope>): <subject>

<body>

<footer>
```

#### Commit Types
- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, missing semicolons, etc.)
- **refactor**: Code refactoring
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **chore**: Maintenance tasks (dependencies, build config)

#### Good Commit Examples
```bash
# Feature commit
feat(watchlist): add watchlist button to detail page

- Add WatchlistButton component
- Integrate with watchlist context
- Add heart icon with animation
- Persist state to localStorage

# Bug fix commit
fix(api): handle undefined API key gracefully

Show user-friendly error message when API key is missing
instead of crashing the app.

# Refactor commit
refactor(components): extract common button styles

Move repeated button styles to styles/index.ts for reusability.
```

#### Commit Message Best Practices
- **Be descriptive**: Explain what and why, not just what
- **Use present tense**: "Add feature" not "Added feature"
- **Keep it concise**: First line should be under 72 characters
- **Add context**: Use body to explain complex changes
- **Reference issues**: Link to related issues/tickets if applicable
- **One logical change per commit**: Don't mix unrelated changes

#### Bad Commit Examples (Avoid These)
```bash
# Too vague
git commit -m "fix stuff"
git commit -m "update"
git commit -m "changes"

# Better alternatives
git commit -m "fix(watchlist): handle localStorage errors gracefully"
git commit -m "refactor(header): extract navigation logic to custom hook"
git commit -m "feat(catalog): add infinite scroll pagination"
```

### Following Existing Patterns

#### Component Patterns
When creating new components, follow existing patterns:

**File Structure:**
```
ComponentName/
  ├── index.tsx          # Main component
  └── ComponentName.tsx  # Sub-components (if needed)
```

**Component Template:**
```typescript
import { ... } from "@/...";
import { ... } from "react-icons/...";

interface ComponentNameProps {
  // Define all props with types
  prop1: string;
  prop2?: number; // Optional props
}

const ComponentName = ({ prop1, prop2 }: ComponentNameProps) => {
  // Hooks at the top
  const { state } = useContext();
  
  // Event handlers
  const handleClick = () => {
    // Handler logic
  };
  
  // Early returns for loading/error states
  if (isLoading) return <Loader />;
  if (isError) return <Error error="..." />;
  
  // Main render
  return (
    <div className={cn("base-classes", conditionalClasses)}>
      {/* Component JSX */}
    </div>
  );
};

export default ComponentName;
```

#### Naming Conventions
- **Components**: PascalCase (`WatchlistButton`, `MovieCard`)
- **Files**: Match component name (`WatchlistButton/index.tsx`)
- **Hooks**: Start with `use` (`useWatchlist`, `useMotion`)
- **Utilities**: camelCase (`saveWatchlist`, `getErrorMessage`)
- **Constants**: camelCase for variables, UPPER_CASE for true constants
- **Types/Interfaces**: PascalCase with `I` prefix (`IWatchlistItem`)

#### Import Order
Follow this import order for consistency:
```typescript
// 1. React and React-related
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// 2. Third-party libraries
import { FaHeart } from "react-icons/fa";
import { m } from "framer-motion";

// 3. Internal imports (using @ alias)
import { MovieCard, Loader } from "@/common";
import { useWatchlist } from "@/context/watchlistContext";
import { cn } from "@/utils/helper";
import { maxWidth } from "@/styles";
```

#### State Management Patterns
- **Global state**: Use Context API (like `ThemeContext`, `GlobalContext`)
- **API state**: Use RTK Query (like `useGetShowsQuery`)
- **Local state**: Use `useState` for component-specific state
- **Derived state**: Compute from props/state, don't store separately

#### Styling Patterns
- **Use Tailwind utilities**: Prefer utility classes over custom CSS
- **Extract reusable styles**: Add to `src/styles/index.ts` if used 3+ times
- **Use `cn()` utility**: For conditional classes
- **Theme-aware**: Always consider dark/light mode
- **Responsive**: Use Tailwind breakpoints (`sm:`, `md:`, `lg:`)

### Code Quality Standards

#### TypeScript Best Practices
- **Always type props**: Define interfaces for all component props
- **Avoid `any`**: Use proper types or `unknown` if type is truly unknown
- **Use type inference**: Let TypeScript infer types when possible
- **Export types**: Export interfaces/types that might be reused

```typescript
// Good
interface MovieCardProps {
  movie: IMovie;
  category: "movie" | "tv";
  onSelect?: (id: number) => void;
}

// Avoid
const MovieCard = ({ movie, category }: any) => { ... }
```

#### Code Organization
- **Single Responsibility**: Each component/function should do one thing
- **DRY Principle**: Don't Repeat Yourself - extract reusable code
- **Separation of Concerns**: 
  - Components handle UI
  - Services handle API calls
  - Utils handle helper functions
  - Context handles global state

#### Error Handling
- **Always handle errors**: Don't let errors crash the app
- **User-friendly messages**: Show helpful error messages
- **Graceful degradation**: App should work even if some features fail
- **Log errors**: Use `console.error` for debugging (remove in production)

```typescript
// Good error handling
try {
  const data = await fetchData();
  return data;
} catch (error) {
  console.error("Failed to fetch data:", error);
  return <Error error="Unable to load data. Please try again." />;
}
```

#### Performance Considerations
- **Lazy load pages**: Use `lazy()` for route components
- **Lazy load images**: Use `react-lazy-load-image-component`
- **Memoize expensive computations**: Use `useMemo` when needed
- **Throttle/debounce**: Use for scroll/resize handlers
- **Avoid unnecessary re-renders**: Use `React.memo` for pure components

#### Accessibility (a11y)
- **Semantic HTML**: Use proper HTML elements (`<button>`, `<nav>`, etc.)
- **ARIA labels**: Add labels for screen readers
- **Keyboard navigation**: Ensure all interactive elements are keyboard accessible
- **Focus management**: Manage focus for modals and dynamic content
- **Color contrast**: Ensure text is readable in both themes

```typescript
// Good accessibility
<button
  type="button"
  aria-label="Add to watchlist"
  onClick={handleClick}
>
  <FaHeart />
</button>
```

### Code Review Checklist

Before submitting code for review, check:

#### Functionality
- [ ] Feature works as expected
- [ ] All edge cases handled
- [ ] Error states handled gracefully
- [ ] Loading states implemented

#### Code Quality
- [ ] TypeScript types are correct
- [ ] No console.logs or debug code
- [ ] Code follows existing patterns
- [ ] No unused imports or variables
- [ ] Functions are well-named and clear

#### UI/UX
- [ ] Responsive on all screen sizes
- [ ] Works in dark and light themes
- [ ] Animations are smooth
- [ ] Loading states are clear
- [ ] Error messages are helpful

#### Testing
- [ ] Manually tested all functionality
- [ ] Tested edge cases
- [ ] Tested on multiple browsers
- [ ] Tested responsive design
- [ ] Tested theme compatibility

### Documentation Practices

#### Code Comments
- **Explain why, not what**: Code should be self-documenting
- **Comment complex logic**: If it's not obvious, add a comment
- **Update comments**: Keep comments in sync with code

```typescript
// Good comment
// Filter out items that were added more than 30 days ago
// to prevent watchlist from growing indefinitely
const recentItems = watchlist.filter(item => {
  const daysSinceAdded = (Date.now() - item.addedAt) / (1000 * 60 * 60 * 24);
  return daysSinceAdded < 30;
});

// Bad comment (obvious from code)
// Set the count to the length of the array
const count = items.length;
```

#### Component Documentation
For complex components, add JSDoc comments:
```typescript
/**
 * WatchlistButton - Toggle button for adding/removing items from watchlist
 * 
 * @param id - TMDB ID of the movie/TV show
 * @param category - Type of content ('movie' or 'tv')
 * @param size - Size of the button ('sm' | 'md' | 'lg')
 * @param onToggle - Optional callback when watchlist state changes
 */
const WatchlistButton = ({ id, category, size = 'md', onToggle }: Props) => {
  // Component implementation
};
```

#### Update Documentation
- **Update CODEBASE.md**: When adding new patterns or conventions
- **Update README.md**: When adding new setup steps or features
- **Update spec files**: When requirements change

### Development Workflow

#### Before Starting Work
1. **Read the spec**: Understand requirements fully
2. **Review existing code**: See how similar features are implemented
3. **Plan the approach**: Break down into small, testable steps
4. **Check dependencies**: Ensure you have what you need

#### During Development
1. **Work incrementally**: One feature at a time
2. **Test frequently**: After each step
3. **Commit often**: Small, logical commits
4. **Stay consistent**: Follow existing patterns

#### Before Committing
1. **Review your changes**: Look at the diff
2. **Test one more time**: Verify everything works
3. **Check for issues**: Linting, TypeScript errors
4. **Write good commit message**: Descriptive and clear

#### After Committing
1. **Test the build**: Ensure it compiles
2. **Test the app**: Verify it runs correctly
3. **Update documentation**: If patterns changed

### Code Quality Tools

#### ESLint
- Already configured in the project
- Run `npm run lint` (if configured) to check for issues
- Fix linting errors before committing

#### TypeScript
- Strict mode enabled
- Fix all TypeScript errors before committing
- Don't use `@ts-ignore` unless absolutely necessary (and add a comment explaining why)

#### Browser DevTools
- Use React DevTools for debugging components
- Use Network tab to debug API calls
- Use Console for error messages
- Use Performance tab for performance issues

---

## 📚 Additional Resources

- **TMDB API Docs**: https://developers.themoviedb.org/3
- **React Router Docs**: https://reactrouter.com/
- **RTK Query Docs**: https://redux-toolkit.js.org/rtk-query/overview
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Framer Motion Docs**: https://www.framer.com/motion/

---

## 🐛 Common Issues & Solutions

### Environment Variables Not Loading
- Ensure variables start with `VITE_`
- Restart dev server after creating/modifying `.env`
- Check file is in project root, not `src/`

### TypeScript Errors
- Check `tsconfig.json` paths configuration
- Ensure types are properly imported
- Use `@/` alias for imports

### Styling Issues
- Check Tailwind classes are valid
- Verify dark mode classes use `dark:` prefix
- Use `cn()` utility for conditional classes

### API Errors
- Verify API key is correct
- Check network tab for actual API calls
- Ensure base URL is correct

---

## 🆕 Recent Updates

### Watchlist Feature Enhancements (Latest)

#### 1. Seamless WatchlistButton Interaction
- **Issue Fixed**: The watchlist button previously showed a persistent focus ring after clicking, requiring users to click outside to remove it.
- **Solution**: 
  - Changed from `focus:ring-2` to `focus-visible:ring-2` to only show focus ring on keyboard navigation
  - Added automatic blur after click to ensure no focus remains
  - Improved user experience with seamless mouse click interactions

#### 2. WatchlistButton Integration in MovieCard
- **Enhancement**: Added watchlist functionality directly to movie cards throughout the app
- **Implementation**:
  - WatchlistButton now appears in the top right corner of every MovieCard
  - Positioned with `absolute` positioning and `z-10` to appear above other elements
  - Uses `size="sm"` for compact display on cards
  - Maintains all watchlist functionality (add/remove, animation, state persistence)
- **Benefits**:
  - Users can add/remove movies from watchlist from anywhere in the app
  - No need to navigate to detail page to manage watchlist
  - Consistent watchlist access across all movie displays (Home, Catalog, Watchlist pages)

#### Component Details

**WatchlistButton** (`src/common/WatchlistButton/index.tsx`):
- Uses `focus-visible` for keyboard-only focus indication
- Automatically blurs after click to prevent persistent focus ring
- Supports three sizes: `sm`, `md`, `lg`
- Includes smooth animation on state change
- Fully accessible with ARIA labels

**MovieCard** (`src/common/MovieCard/index.tsx`):
- Now includes WatchlistButton in top right corner
- Button positioned absolutely to not interfere with card layout
- Maintains existing hover overlay and navigation functionality
- WatchlistButton has higher z-index to ensure visibility

---

**Last Updated**: [Current Date]
**Version**: 1.1
