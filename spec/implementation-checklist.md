# Watchlist Feature - Implementation Checklist

This checklist breaks down the implementation into small, testable steps. Check off each item as you complete and test it.

---

## Phase 1: Core Functionality

### Step 1: Storage & Context Setup

#### 1.1 Create Storage Utility
- [ ] Create `src/utils/watchlistStorage.ts`
- [ ] Implement `saveWatchlist(watchlist: WatchlistItem[]): void`
- [ ] Implement `loadWatchlist(): WatchlistItem[]`
- [ ] Implement `clearWatchlist(): void`
- [ ] **Test**: Open browser console, manually test storage functions

#### 1.2 Create Watchlist Context
- [ ] Create `src/context/watchlistContext.tsx`
- [ ] Define `WatchlistItem` interface
- [ ] Create context with initial state
- [ ] Implement `addToWatchlist()` function
- [ ] Implement `removeFromWatchlist()` function
- [ ] Implement `isInWatchlist()` helper
- [ ] Implement `getWatchlistCount()` helper
- [ ] **Test**: Use React DevTools to verify context state updates

#### 1.3 Integrate Context Provider
- [ ] Import WatchlistProvider in `src/main.tsx`
- [ ] Wrap app with WatchlistProvider
- [ ] **Test**: Verify app still loads without errors
- [ ] **Test**: Check React DevTools shows WatchlistContext

---

### Step 2: Watchlist Button Component

#### 2.1 Create Button Component
- [ ] Create `src/common/WatchlistButton/index.tsx`
- [ ] Add props interface (id, category, size?)
- [ ] Use `useWatchlist()` hook
- [ ] Implement toggle functionality
- [ ] Add heart icon (filled/outline based on state)
- [ ] **Test**: Render button in a test page, verify icon changes on click

#### 2.2 Add to Detail Page
- [ ] Import WatchlistButton in `src/pages/Detail/index.tsx`
- [ ] Add button near movie title or poster
- [ ] Pass correct id and category props
- [ ] **Test**: Navigate to a movie detail page, click button, verify it works
- [ ] **Test**: Refresh page, verify button state persists (shows filled heart)

#### 2.3 Add Visual Feedback
- [ ] Add Framer Motion animation for icon change
- [ ] Add hover state/tooltip
- [ ] Optional: Add toast notification
- [ ] **Test**: Verify smooth animation, hover states work

---

### Step 3: Watchlist Page

#### 3.1 Create Page Component
- [ ] Create `src/pages/Watchlist/index.tsx`
- [ ] Use `useWatchlist()` hook to get watchlist
- [ ] Display watchlist count in header
- [ ] **Test**: Create temporary route, verify page loads

#### 3.2 Display Watchlist Items
- [ ] Map through watchlist items
- [ ] Use existing `MovieCard` component
- [ ] Handle fetching movie data (may need to fetch from TMDB API)
- [ ] **Test**: Add items to watchlist, navigate to page, verify they display

#### 3.3 Handle Empty State
- [ ] Create `src/pages/Watchlist/components/EmptyState.tsx`
- [ ] Add illustration/icon
- [ ] Add helpful message
- [ ] Show when watchlist.length === 0
- [ ] **Test**: Clear watchlist, verify empty state shows

#### 3.4 Add Route
- [ ] Add route in `src/App.tsx`: `<Route path="/watchlist" element={<Watchlist />} />`
- [ ] **Test**: Navigate to `/watchlist` URL, verify page loads

---

### Step 4: Navigation Integration

#### 4.1 Update Constants
- [ ] Add watchlist link to `src/constants/index.ts` navLinks array
- [ ] Choose appropriate icon (FaBookmark, FaHeart, etc.)
- [ ] **Test**: Verify constants export correctly

#### 4.2 Add to Header
- [ ] Import navLinks in `src/common/Header/index.tsx`
- [ ] Add watchlist link to navigation menu
- [ ] **Test**: Verify link appears in desktop header
- [ ] **Test**: Click link, verify navigation works

#### 4.3 Add to Sidebar
- [ ] Import navLinks in `src/common/SideBar/index.tsx`
- [ ] Add watchlist link to sidebar menu
- [ ] **Test**: Open mobile menu, verify link appears
- [ ] **Test**: Click link, verify navigation works

---

### Step 5: Polish & Edge Cases

#### 5.1 Error Handling
- [ ] Handle localStorage errors gracefully
- [ ] Handle invalid data in localStorage
- [ ] Add try-catch blocks where needed
- [ ] **Test**: Disable localStorage, verify app doesn't crash
- [ ] **Test**: Manually corrupt localStorage data, verify recovery

#### 5.2 Responsive Design
- [ ] Test watchlist page on mobile
- [ ] Test watchlist button on mobile detail page
- [ ] Verify grid layout works on all screen sizes
- [ ] **Test**: Use browser dev tools to test different screen sizes

#### 5.3 Accessibility
- [ ] Add ARIA labels to watchlist button
- [ ] Ensure keyboard navigation works
- [ ] Test with screen reader (optional)
- [ ] **Test**: Navigate using only keyboard (Tab, Enter)

#### 5.4 Theme Compatibility
- [ ] Verify watchlist page works in dark mode
- [ ] Verify watchlist page works in light mode
- [ ] Verify button colors are visible in both themes
- [ ] **Test**: Toggle theme, verify everything looks good

#### 5.5 Performance
- [ ] Test with 50+ items in watchlist
- [ ] Verify page load time is acceptable
- [ ] Check for any memory leaks
- [ ] **Test**: Add many items, verify performance

---

## Testing Summary

After completing all steps, perform these comprehensive tests:

### Functional Tests
- [ ] Add movie to watchlist → Verify it appears
- [ ] Add TV show to watchlist → Verify it appears
- [ ] Remove item from watchlist → Verify it disappears
- [ ] Add same item twice → Should toggle (not duplicate)
- [ ] Navigate away and back → Watchlist persists
- [ ] Close browser and reopen → Watchlist persists
- [ ] Clear browser data → Watchlist clears (expected)

### UI/UX Tests
- [ ] All animations are smooth
- [ ] All hover states work
- [ ] Empty state is helpful
- [ ] Navigation is intuitive
- [ ] Design matches app aesthetic

### Cross-Browser Tests
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (if on Mac)
- [ ] Mobile browsers

---

## Quick Test Commands

### Test localStorage directly (in browser console)
```javascript
// Check if watchlist exists
localStorage.getItem('tmdb-watchlist')

// Manually add an item (for testing)
localStorage.setItem('tmdb-watchlist', JSON.stringify([{id: 123, category: 'movie', addedAt: Date.now()}]))
```

### Test Context (in React DevTools)
- Open React DevTools
- Find WatchlistProvider
- Check context value
- Verify state updates when adding/removing items

---

## Notes

- Test after each major step, not just at the end
- If something doesn't work, fix it before moving to the next step
- Keep the browser console open to catch any errors
- Use React DevTools to debug state issues

---

**Status**: Ready to start
**Start with**: Step 1.1 - Create Storage Utility
