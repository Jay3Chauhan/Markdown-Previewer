# Markdown Previewer PRD

A professional, full-featured Markdown editor and previewer with GitHub-flavored markdown support, real-time preview, and advanced export capabilities.

**Experience Qualities**:
1. Professional - Clean, modern interface that feels like a developer tool with enterprise-grade polish
2. Efficient - Fast, responsive editing with instant preview updates and smooth transitions
3. Versatile - Comprehensive feature set supporting all markdown formats and multiple export options

**Complexity Level**: Complex Application (advanced functionality, accounts)
  - Multiple interconnected features including file handling, real-time editing, export systems, theme management, and PWA capabilities requiring sophisticated state management.

## Essential Features

**Live Markdown Editor**
- Functionality: Real-time markdown editing with syntax highlighting and live preview
- Purpose: Enables efficient markdown authoring with immediate visual feedback
- Trigger: User types in editor pane or uploads .md file
- Progression: Type/paste markdown → Auto-parse → Update preview → Auto-save to localStorage
- Success criteria: Preview updates within 100ms of typing, syntax highlighting works, auto-save persists between sessions

**File Management System**
- Functionality: Upload, save, and export markdown files in multiple formats (.md, .html, .pdf)
- Purpose: Provides complete file lifecycle management for markdown documents
- Trigger: User clicks file operations in toolbar or uses keyboard shortcuts
- Progression: Click upload → Select .md file → Load into editor → Edit → Export in desired format
- Success criteria: Successfully handles files up to 10MB, exports maintain formatting, error handling for invalid files

**GitHub-Flavored Markdown Support**
- Functionality: Complete GFM parsing including tables, task lists, code blocks with syntax highlighting
- Purpose: Ensures compatibility with GitHub and modern markdown standards
- Trigger: User writes GFM syntax in editor
- Progression: Type GFM syntax → Parse with remark-gfm → Render with appropriate styling → Display in preview
- Success criteria: All GFM features render correctly, code syntax highlighting works for 20+ languages

**Responsive Layout System**
- Functionality: Adaptive UI that switches between side-by-side and toggle views based on screen size
- Purpose: Optimal viewing experience across all devices
- Trigger: Screen resize or device orientation change
- Progression: Detect viewport → Apply appropriate layout → Maintain state between views
- Success criteria: Smooth transitions, maintains scroll position, works on screens 320px+

**Theme & Settings Management**
- Functionality: Dark/light mode toggle, font size adjustment, editor preferences
- Purpose: Personalizable experience that adapts to user preferences and environment
- Trigger: User interacts with theme toggle or settings panel
- Progression: Change setting → Update UI theme/preferences → Persist to localStorage → Apply across all components
- Success criteria: Instant theme switching, settings persist between sessions, accessible contrast ratios

## Edge Case Handling

- **Large File Uploads**: Implement file size limits and progressive loading for files >5MB
- **Invalid Markdown**: Graceful handling of malformed syntax with error indicators
- **Network Failures**: Offline capability for core editing features via PWA caching
- **Mobile Keyboard**: Proper viewport handling and toolbar positioning on mobile devices
- **Browser Compatibility**: Fallbacks for modern features in older browsers

## Design Direction

The design should feel like a premium developer tool - clean, minimalist interface with subtle professional touches that inspire confidence and focus, similar to VS Code or Notion's editing experience.

## Color Selection

Triadic color scheme using cool blues, warm oranges, and neutral grays to create a balanced, professional appearance that works in both light and dark themes.

- **Primary Color**: Deep Blue (oklch(0.4 0.15 240)) - Communicates trust, professionalism, and technological sophistication
- **Secondary Colors**: Soft Gray (oklch(0.8 0.02 240)) for backgrounds and Cool Blue (oklch(0.6 0.1 240)) for supporting elements
- **Accent Color**: Warm Orange (oklch(0.65 0.15 45)) - Attention-grabbing highlight for CTAs and important interactive elements
- **Foreground/Background Pairings**:
  - Background Light (oklch(0.98 0.01 240)): Dark Gray text (oklch(0.2 0.02 240)) - Ratio 8.1:1 ✓
  - Background Dark (oklch(0.15 0.02 240)): Light Gray text (oklch(0.9 0.01 240)) - Ratio 7.8:1 ✓
  - Primary (oklch(0.4 0.15 240)): White text (oklch(1 0 0)) - Ratio 5.2:1 ✓
  - Accent (oklch(0.65 0.15 45)): White text (oklch(1 0 0)) - Ratio 4.8:1 ✓

## Font Selection

Typography should convey clarity and readability while maintaining a modern, technical aesthetic using a combination of Inter for UI elements and JetBrains Mono for code.

- **Typographic Hierarchy**:
  - H1 (App Title): Inter Bold/32px/tight letter spacing
  - H2 (Section Headers): Inter Semibold/24px/normal spacing
  - Body (UI Text): Inter Regular/16px/normal spacing
  - Code (Editor): JetBrains Mono Regular/14px/monospace spacing
  - Caption (Metadata): Inter Regular/14px/loose letter spacing

## Animations

Subtle, purposeful animations that enhance usability without distracting from content creation - smooth transitions for theme switching, gentle hover states, and fluid layout changes.

- **Purposeful Meaning**: Motion reinforces the app's professional, efficient personality while guiding attention to important state changes
- **Hierarchy of Movement**: Theme transitions and layout changes receive primary animation focus, with secondary micro-interactions on buttons and form elements

## Component Selection

- **Components**: Dialog for settings, Card for preview containers, Tabs for layout switching, Button variants for toolbar actions, Textarea for editor, ScrollArea for preview content
- **Customizations**: Custom CodeEditor component wrapping textarea with syntax highlighting, Custom FileUpload with drag-drop support, Custom ExportDialog with format selection
- **States**: Buttons have distinct hover/active states with subtle shadows, Inputs show clear focus rings, Loading states use skeleton components
- **Icon Selection**: Phosphor icons for consistent weight and style - Edit, Eye, Download, Settings, Moon/Sun for theme toggle
- **Spacing**: Consistent 4px base unit (space-1 to space-16) with generous whitespace in editor areas
- **Mobile**: Stacked layout on mobile with floating action button for quick actions, collapsible toolbar, touch-optimized controls with 44px minimum touch targets