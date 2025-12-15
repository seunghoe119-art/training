# Design Guidelines: Mobile Basketball Training App

## Design Approach
**User-Specified Design**: The user has provided comprehensive design requirements. Follow these specifications precisely.

**Theme**: Intense, sporty dark theme emphasizing basketball's dynamic energy.

## Typography
- **Card Titles**: Large, bold, high-impact font (use weight-700 or weight-800)
- **Card Subtitles**: Small, lightweight descriptive text (use weight-400)
- **Button Text**: Medium weight (weight-500) Korean text "모든 루키 번들" with arrow icon

## Layout System
- **Mobile-first**: Optimized for mobile viewports
- **Spacing**: Use Tailwind units of 4, 6, and 8 (p-4, p-6, m-8) for consistent rhythm
- **Card Spacing**: Distinct separation between cards with either thin dividing lines or visible gaps

## Component Library

### Header
- Dark background with 'WADE' branding prominently displayed
- Minimal, sporty aesthetic

### Main Content Cards (5 Total)
**Card Structure**:
- Full-width horizontal cards in scrollable vertical layout
- Red gradient background (#A6302E to darker variant)
- Two-column internal layout:
  - **Left Column**: Category title (large, bold), subtitle description (small), "모든 루키 번들" button with arrow icon at bottom
  - **Right Column**: Dynamic basketball player image with background removed, positioned to extend slightly beyond card boundaries for dramatic effect

**Card Content**:
1. 볼 핸들링 / 파워 드리블 (한 손)
2. 슈팅 / 자유투
3. 드리블 / 파워 드리블 크로스오버
4. 패스 / 체스트 패스
5. 수비 / 맨투맨 수비

### Bottom Navigation Bar
- **Position**: Fixed/sticky at bottom
- **Background**: White OR very dark gray (ensure excellent readability)
- **Icons** (left to right):
  1. Training/Checklist (clipboard) - **Active state highlighted**
  2. Profile/Membership (ID card)
  3. Tactics/Strategy (playbook/X,O)
  4. Store/Shop (shopping bag)
- **Icon Style**: Use Heroicons or Font Awesome via CDN
- **Active State**: Clear visual distinction for active icon

## Images
**Required**: 5 basketball player action images with backgrounds removed (PNG with transparency):
1. Power dribble single-hand motion
2. Free throw shooting form
3. Power dribble crossover
4. Chest pass motion
5. Man-to-man defensive stance

**Placement**: Right side of each card, positioned to dramatically extend beyond card edges
**Style**: Dynamic action shots, high energy, professional quality

## Accessibility
- High contrast between text and red gradient backgrounds
- Clear active states in navigation
- Readable font sizes for Korean text
- Tap targets minimum 44px for mobile

## Critical Requirements
- All text in Korean language
- Scrollable main content area (vertical)
- No animations unless subtle card transitions
- Mobile viewport optimization paramount
- Precise red color (#A6302E) for card gradients