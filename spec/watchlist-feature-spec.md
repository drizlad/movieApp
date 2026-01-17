# Watchlist Feature Specification

## 📋 Overview

This document outlines the specification for adding a watchlist feature that allows users to save their favorite movies and TV shows for later viewing. The implementation will be done in phases to allow for incremental testing and validation.

---

## 🎯 Goals

- Allow users to save movies and TV shows to a personal watchlist
- Provide easy access to saved content
- Maintain watchlist data across browser sessions
- Keep the implementation simple and testable

---

## 📝 Requirements

### Functional Requirements

#### Phase 1: MVP (Minimum Viable Product)
1. **Add to Watchlist**
   - Users can add a movie/TV show to their watchlist from:
     - Movie/TV show detail page
     - Movie card hover state (optional for Phase 1)
   - Visual feedback when item is added (icon change, toast notification, or both)

2. **Remove from Watchlist**
   - Users can remove items from their watchlist
   - Visual feedback when item is removed

3. **View Watchlist**
   - New "Watchlist" page accessible from navigation
   - Display all saved movies and TV shows in a grid layout
   - Show empty state when watchlist is empty

4. **Persistence**
   - Watchlist data saved to browser's localStorage
   - Data persists across browser sessions
   - Data persists across page refreshes

#### Phase 2: Enhancements (Future)
- Filter watchlist by movies vs TV shows
- Sort watchlist (by date added, title, rating)
- Mark items as "watched" vs "to watch"
- Export watchlist
- Share watchlist

### Non-Functional Requirements

1. **Performance**
   - Watchlist operations should be instant (localStorage is fast)
   - No impact on existing app performance

2. **User Experience**
   - Clear visual indicators for watchlist status
   - Smooth animations/transitions
   - Consistent with existing app design patterns

3. **Accessibility**
   - Watchlist buttons should be keyboard accessible
   - Proper ARIA labels for screen readers

---

## 👤 User Stories

1. **As a user**, I want to add a movie to my watchlist so I can remember to watch it later.
2. **As a user**, I want to see all my saved movies and TV shows in one place.
3. **As a user**, I want to remove items from my watchlist when I'm no longer interested.
4. **As a user**, I want my watchlist to persist even if I close the browser.

---

## 🎨 Design Approach

### UI Components

#### 1. Watchlist Button/Icon
- **Location**: Movie/TV show detail page (near title or poster)
- **Design**: Heart icon (filled = in watchlist, outline = not in watchlist)
- **Behavior**: 
  - Click to toggle (add/remove)
  - Smooth animation on state change
  - Tooltip showing current state ("Add to watchlist" / "Remove from watchlist")

#### 2. Watchlist Page
- **Route**: `/watchlist`
- **Layout**: 
  - Header with title "My Watchlist" and count
  - Grid layout matching Catalog page style
  - Empty state with illustration and message
- **Movie Cards**: 
  - Same MovieCard component used throughout app
  - Show watchlist indicator (heart icon) on cards
  - Allow removal directly from card (optional)

#### 3. Navigation
- **Header**: Add "Watchlist" link to navigation menu
- **Sidebar**: Add "Watchlist" link to mobile sidebar
- **Icon**: Bookmark or Heart icon

### Visual Design Guidelines

- **Colors**: Use existing app color scheme (red accent: `#ff0000`)
- **Icons**: Use `react-icons` library (consistent with existing code)
- **Animations**: Use Framer Motion (already in project) for smooth transitions
- **Spacing**: Follow existing Tailwind spacing patterns
- **Typography**: Match existing font styles

### Empty State Design

When watchlist is empty:
- Illustration (can use existing SVG assets or simple icon)
- Message: "Your watchlist is empty"
- Sub-message: "Start adding movies and TV shows you want to watch!"
- Optional: Link to browse movies/TV shows

---

## 🛠 Technical Approach

### Data Structure

```typescript
interface WatchlistItem {
  id: number;              // TMDB ID
  category: 'movie' | 'tv'; // Type of content
  addedAt: number;         // Timestamp when added
  // Optional: Can store additional metadata if needed
  // title?: string;
  // poster_path?: string;
}

// Watchlist will be stored as an array
type Watchlist = WatchlistItem[];
```

### Storage Strategy

**Phase 1: localStorage**
- Store watchlist as JSON string in localStorage
- Key: `tmdb-watchlist`
- Benefits: Simple, no backend needed, works offline
- Limitations: Only available on same browser/device

**Future Consideration**: 
- Could migrate to IndexedDB for larger storage
- Could add backend sync for cross-device access

### State Management

**Approach**: React Context API (consistent with existing app pattern)
- Create `WatchlistContext` similar to `ThemeContext` and `GlobalContext`
- Provide watchlist state and methods:
  - `watchlist: WatchlistItem[]`
  - `addToWatchlist(item: WatchlistItem): void`
  - `removeFromWatchlist(id: number, category: string): void`
  - `isInWatchlist(id: number, category: string): boolean`
  - `getWatchlistCount(): number`

### Component Structure

```
src/
├── context/
│   └── watchlistContext.tsx          # Watchlist state management
├── pages/
│   └── Watchlist/
│       ├── index.tsx                 # Watchlist page component
│       └── components/
│           └── EmptyState.tsx        # Empty state component
├── common/
│   └── WatchlistButton/
│       └── index.tsx                 # Reusable watchlist toggle button
└── utils/
    └── watchlistStorage.ts           # localStorage helper functions
```

---

## 🔧 Recommended Tech Stack

### Already in Project (No New Dependencies)
- ✅ **React** - Component framework
- ✅ **TypeScript** - Type safety
- ✅ **React Context API** - State management
- ✅ **Framer Motion** - Animations
- ✅ **React Icons** - Icons (FaHeart, FaRegHeart, etc.)
- ✅ **Tailwind CSS** - Styling
- ✅ **React Router** - Navigation

### Optional Enhancements (Future)
- **React Hot Toast** or **React Toastify** - Toast notifications (if not using simple state feedback)
- **date-fns** - Date formatting (if showing "Added X days ago")

**Decision**: Keep it simple - use only existing dependencies for Phase 1.

---

## 📦 Implementation Phases

### Phase 1: Core Functionality (MVP)

#### Step 1: Setup Storage & Context
- [ ] Create `watchlistStorage.ts` utility for localStorage operations
- [ ] Create `watchlistContext.tsx` with context provider
- [ ] Add WatchlistProvider to `main.tsx`
- [ ] Test: Verify context works, localStorage saves/loads

#### Step 2: Watchlist Button Component
- [ ] Create `WatchlistButton` component
- [ ] Add button to Detail page
- [ ] Implement add/remove functionality
- [ ] Add visual feedback (icon change, animation)
- [ ] Test: Add/remove items, verify persistence

#### Step 3: Watchlist Page
- [ ] Create Watchlist page component
- [ ] Add route in `App.tsx`
- [ ] Display watchlist items using existing MovieCard component
- [ ] Implement empty state
- [ ] Test: View watchlist, empty state, navigation

#### Step 4: Navigation Integration
- [ ] Add "Watchlist" link to Header navigation
- [ ] Add "Watchlist" link to Sidebar navigation
- [ ] Add to constants/navLinks
- [ ] Test: Navigation works from all locations

#### Step 5: Polish & Testing
- [ ] Add loading states if needed
- [ ] Test edge cases (duplicate adds, invalid data)
- [ ] Verify responsive design
- [ ] Test across browsers
- [ ] Verify accessibility

### Phase 2: Enhancements (Future)
- Filter by category (movies vs TV)
- Sort functionality
- Watched/To Watch status
- Bulk actions
- Export/share functionality

---

## 🧪 Testing Strategy

### Manual Testing Checklist

#### Functionality
- [ ] Add movie to watchlist from detail page
- [ ] Add TV show to watchlist from detail page
- [ ] Remove item from watchlist
- [ ] View watchlist page
- [ ] Navigate to watchlist from header
- [ ] Navigate to watchlist from sidebar (mobile)
- [ ] Verify persistence after page refresh
- [ ] Verify persistence after browser restart
- [ ] Test empty state

#### Edge Cases
- [ ] Try to add same item twice (should toggle)
- [ ] Remove item that doesn't exist (should handle gracefully)
- [ ] Test with localStorage disabled
- [ ] Test with very large watchlist (100+ items)

#### UI/UX
- [ ] Verify button animations are smooth
- [ ] Check responsive design on mobile
- [ ] Verify dark/light theme compatibility
- [ ] Check keyboard navigation
- [ ] Verify screen reader compatibility

---

## 📊 Success Metrics

### Phase 1 Success Criteria
- ✅ Users can add items to watchlist
- ✅ Users can view their watchlist
- ✅ Users can remove items from watchlist
- ✅ Watchlist persists across sessions
- ✅ No performance degradation
- ✅ UI is intuitive and matches app design

---

## 🔄 Data Flow

### Adding to Watchlist
1. User clicks watchlist button on detail page
2. `WatchlistButton` calls `addToWatchlist()` from context
3. Context updates state and saves to localStorage
4. UI updates (icon changes, animation plays)
5. Optional: Show toast notification

### Viewing Watchlist
1. User navigates to `/watchlist`
2. Watchlist page loads
3. Context reads from localStorage
4. Page displays items or empty state
5. Items rendered using existing `MovieCard` component

### Removing from Watchlist
1. User clicks watchlist button (already added)
2. `WatchlistButton` calls `removeFromWatchlist()` from context
3. Context updates state and saves to localStorage
4. UI updates (icon changes, animation plays)
5. If on watchlist page, item disappears from view

---

## 🚨 Error Handling

### Scenarios to Handle

1. **localStorage Full**
   - Show user-friendly error message
   - Suggest removing items

2. **localStorage Disabled/Blocked**
   - Gracefully degrade (show message)
   - Watchlist won't persist but can still work in session

3. **Invalid Data in localStorage**
   - Clear corrupted data
   - Start with empty watchlist
   - Log error for debugging

4. **Network Issues (if fetching additional data)**
   - Not applicable for Phase 1 (all data local)

---

## 📚 Code Examples

### Watchlist Context Structure (Pseudo-code)

```typescript
interface WatchlistContextType {
  watchlist: WatchlistItem[];
  addToWatchlist: (item: WatchlistItem) => void;
  removeFromWatchlist: (id: number, category: string) => void;
  isInWatchlist: (id: number, category: string) => boolean;
  getWatchlistCount: () => number;
}
```

### Watchlist Button Usage

```typescript
<WatchlistButton 
  id={movie.id} 
  category="movie" 
  size="lg" 
/>
```

### Watchlist Page Structure

```typescript
const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();
  
  if (watchlist.length === 0) {
    return <EmptyState />;
  }
  
  return (
    <div>
      <h1>My Watchlist ({watchlist.length})</h1>
      <div className="grid">
        {watchlist.map(item => (
          <MovieCard 
            key={`${item.category}-${item.id}`}
            movie={getMovieData(item)}
            category={item.category}
          />
        ))}
      </div>
    </div>
  );
};
```

---

## 🎯 Next Steps

1. Review this specification
2. Start with Phase 1, Step 1 (Storage & Context)
3. Test each step before moving to the next
4. Iterate based on feedback

---

## 📝 Notes

- Keep implementation simple and testable
- Follow existing code patterns in the project
- Maintain consistency with current design system
- Document any deviations from this spec
- Consider user feedback for Phase 2 features

---

**Last Updated**: [Current Date]
**Version**: 1.0
**Status**: Ready for Implementation
