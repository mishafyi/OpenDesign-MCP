/** What people need a component for, each a page of the site: the names most registries use. "Name | words to search". */
export const GROUPS: Readonly<Record<string, readonly string[]>> = {
  "Forms and inputs": [
    "Button", "Button group", "Icon button", "Split button", "Copy button", "Toggle", "Toggle group", "Switch", "Checkbox", "Checkbox group", "Radio group", "Select",
    "Multi select", "Combobox", "Autocomplete", "Input", "Input group", "Password input", "Password strength meter | password strength", "Phone input", "Number input | number input", "Search field | search field",
    "Textarea", "Rich text editor", "Mention input", "Tag input", "One-time code input | input otp", "Date picker", "Date range picker", "Time picker", "Calendar", "Color picker", "Emoji picker",
    "File upload", "Dropzone", "Image cropper", "Slider", "Range slider", "Star rating | rating", "Signature pad", "Stepper", "Form", "Contact form", "Inline edit", "Segmented control", "Wheel picker",
    "Hold to confirm button | hold to confirm", "Slide to confirm",
  ],
  Navigation: [
    "Navbar", "Sidebar", "Breadcrumb", "Pagination", "Tabs", "Menubar", "Navigation menu", "Dropdown menu", "Context menu", "Command palette", "Dock", "Footer", "Table of contents", "User menu", "Toolbar",
    "App shell", "Scroll progress", "Back to top button | back to top",
  ],
  "Dialogs and messages": [
    "Dialog", "Alert dialog", "Drawer", "Sheet", "Bottom sheet", "Popover", "Tooltip", "Hover card", "Toast", "Alert", "Notification center", "Cookie consent", "Lightbox", "Product tour | tour", "Announcement bar",
    "Dynamic island",
  ],
  "Lists, tables and status": [
    "Table", "Data table", "Data grid", "Tree view", "File tree", "Timeline", "Avatar", "Avatar group", "Badge", "Card", "Accordion", "Collapsible", "Description list", "Keyboard key | kbd", "QR code", "Code block", "JSON viewer",
    "Diff viewer | diff", "Kanban board", "Event calendar", "Activity feed", "Comment thread", "Link preview", "Sortable list", "Stat card", "Leaderboard", "Empty state", "Skeleton", "Spinner", "Progress bar | progress", "Progress ring",
    "Gauge", "Status badge",
  ],
  Charts: [
    "Bar chart", "Line chart", "Area chart", "Pie chart", "Donut chart", "Radar chart", "Radial chart", "Candlestick chart", "Funnel chart", "Heatmap", "Treemap", "Scatter chart", "Sankey chart", "Waterfall chart", "Sparkline",
  ],
  "Landing page sections": [
    "Hero section | hero", "Features section | features", "Bento grid", "Pricing table | pricing", "Comparison table", "Testimonials", "Logo cloud", "FAQ section | faq", "Call to action | cta", "Stats section | stats", "Team section | team",
    "Newsletter signup | newsletter", "Blog section | blog", "Contact section | contact", "Changelog", "Integrations section | integrations", "Gallery", "Product card", "404 page | not found", "Countdown", "Marquee",
  ],
  "App screens": [
    "Login form | login", "Sign-up form | sign up", "Forgot password form | forgot password", "Onboarding", "Settings page | settings", "Dashboard", "Checkout", "Invoice", "Profile card", "Inbox", "Usage meter", "Approval card",
    "Theme toggle",
  ],
  "AI and chat": [
    "AI chat | ai chat", "Prompt input", "Chat message | message", "Streaming text", "Reasoning", "Tool call", "Model picker", "Sources and citations | sources", "Voice input", "Typing indicator", "Attachment",
  ],
  "Text effects": ["Typewriter", "Text reveal", "Text scramble", "Gradient text", "Text shimmer", "Text morph", "Number ticker", "Split text", "Text highlighter | highlighter"],
  "Motion and backgrounds": [
    "Magnetic button", "Shimmer button", "Ripple button", "Spotlight card", "Tilt card", "Flip card", "Border beam", "Animated beam", "Aurora background | aurora", "Particles", "Animated gradient background | gradient background", "Confetti", "Globe",
    "Custom cursor | cursor", "Image trail", "Card stack", "Scroll reveal", "Liquid glass", "Progressive blur", "Carousel",
  ],
  Media: ["Video player", "Audio player", "Waveform", "Image gallery", "Image comparison slider | image comparison", "Map"],
};

export interface Need {
  readonly slug: string;
  readonly name: string;
  readonly query: string;
  readonly group: string;
}

export const NEEDS: readonly Need[] = Object.entries(GROUPS).flatMap(([group, entries]) =>
  entries.map((entry) => {
    const [name = "", query = name] = entry.split(" | ");
    return { slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name, query, group };
  })
);
