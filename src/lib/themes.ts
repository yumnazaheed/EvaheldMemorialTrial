// Memorial Theme System - 30 Unique Themes

export interface MemorialTheme {
  id: string;
  name: string;
  category: "classic" | "modern" | "elegant" | "nature" | "artistic";

  // Colors - Enhanced for dark mode support
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    muted: string;
    cardBackground: string;
    // Dark mode colors
    darkBackground?: string;
    darkText?: string;
    darkMuted?: string;
    darkCardBackground?: string;
  };

  // Typography
  typography: {
    headingFont: string;
    bodyFont: string;
    headingWeight: string;
    bodyWeight: string;
  };

  // Layout & Spacing
  layout: {
    containerStyle: "centered" | "full-width" | "magazine";
    sectionSpacing: "compact" | "normal" | "spacious";
    borderRadius: "none" | "small" | "medium" | "large";
  };

  // Visual Elements
  visual: {
    cardStyle: "flat" | "elevated" | "bordered" | "glass";
    backgroundPattern?: string;
    decorativeElements: boolean;
    shadowStyle: "none" | "soft" | "dramatic";
    // Enhanced visual properties
    borderWidth: "none" | "thin" | "medium" | "thick";
    glowEffect: boolean;
  };

  // Component-specific styling
  components: {
    profilePhotoShape: "circle" | "square" | "rounded-square";
    buttonStyle: "rounded" | "pill" | "square";
    timelineStyle: "vertical" | "alternating" | "horizontal";
  };

  // Section-specific overrides
  sections?: {
    alternatingBackground?: string;
    sectionPadding?: string;
    cardSpacing?: string;
  };
}

// 30 Memorial Themes
export const memorialThemes: MemorialTheme[] = [
  // CLASSIC THEMES (8 themes)
  {
    id: "traditional-elegance",
    name: "Traditional Elegance",
    category: "classic",
    colors: {
      primary: "#8B0000",
      secondary: "#DAA520",
      accent: "#CD853F",
      background: "#FAFAFA",
      text: "#2C2C2C",
      muted: "#666666",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Playfair Display",
      bodyFont: "Crimson Text",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "small",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "rounded",
      timelineStyle: "vertical",
    },
  },
  {
    id: "timeless-grace",
    name: "Timeless Grace",
    category: "classic",
    colors: {
      primary: "#1E3A8A",
      secondary: "#F59E0B",
      accent: "#8B5CF6",
      background: "#F8FAFC",
      text: "#1F2937",
      muted: "#6B7280",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Merriweather",
      bodyFont: "Source Serif Pro",
      headingWeight: "700",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "medium",
    },
    visual: {
      cardStyle: "bordered",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "medium",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "rounded",
      timelineStyle: "vertical",
    },
  },
  {
    id: "heritage-brown",
    name: "Heritage",
    category: "classic",
    colors: {
      primary: "#92400E",
      secondary: "#D97706",
      accent: "#F59E0B",
      background: "#FEF7ED",
      text: "#451A03",
      muted: "#78716C",
      cardBackground: "#FFFBEB",
    },
    typography: {
      headingFont: "Libre Baskerville",
      bodyFont: "Libre Baskerville",
      headingWeight: "700",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "spacious",
      borderRadius: "small",
    },
    visual: {
      cardStyle: "bordered",
      decorativeElements: true,
      shadowStyle: "none",
      borderWidth: "medium",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "rounded-square",
      buttonStyle: "square",
      timelineStyle: "vertical",
    },
  },
  {
    id: "memorial-garden",
    name: "Memorial Garden",
    category: "classic",
    colors: {
      primary: "#14532D",
      secondary: "#16A34A",
      accent: "#84CC16",
      background: "#F0FDF4",
      text: "#052E16",
      muted: "#4B5563",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Cormorant Garamond",
      bodyFont: "Lora",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "pill",
      timelineStyle: "vertical",
    },
  },
  {
    id: "vintage-sepia",
    name: "Vintage Sepia",
    category: "classic",
    colors: {
      primary: "#8B4513",
      secondary: "#CD853F",
      accent: "#DEB887",
      background: "#FDF6E3",
      text: "#5D4037",
      muted: "#8D6E63",
      cardBackground: "#FAF0E6",
    },
    typography: {
      headingFont: "Old Standard TT",
      bodyFont: "Old Standard TT",
      headingWeight: "700",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "none",
    },
    visual: {
      cardStyle: "flat",
      decorativeElements: true,
      shadowStyle: "none",
      borderWidth: "none",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "square",
      buttonStyle: "square",
      timelineStyle: "vertical",
    },
  },
  {
    id: "royal-purple",
    name: "Royal Purple",
    category: "classic",
    colors: {
      primary: "#4C1D95",
      secondary: "#7C3AED",
      accent: "#A855F7",
      background: "#FAF5FF",
      text: "#2D1B69",
      muted: "#6B7280",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Cinzel",
      bodyFont: "Crimson Text",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "spacious",
      borderRadius: "medium",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "dramatic",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "rounded",
      timelineStyle: "alternating",
    },
  },
  {
    id: "classic-navy",
    name: "Classic Navy",
    category: "classic",
    colors: {
      primary: "#0F172A",
      secondary: "#1E40AF",
      accent: "#3B82F6",
      background: "#F8FAFC",
      text: "#0F172A",
      muted: "#64748B",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Playfair Display",
      bodyFont: "Source Serif Pro",
      headingWeight: "700",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "small",
    },
    visual: {
      cardStyle: "bordered",
      decorativeElements: false,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "rounded",
      timelineStyle: "vertical",
    },
  },
  {
    id: "warm-burgundy",
    name: "Warm Burgundy",
    category: "classic",
    colors: {
      primary: "#991B1B",
      secondary: "#DC2626",
      accent: "#F87171",
      background: "#FEF2F2",
      text: "#7F1D1D",
      muted: "#6B7280",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Cormorant Garamond",
      bodyFont: "Lora",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "medium",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "pill",
      timelineStyle: "vertical",
    },
  },

  // MODERN THEMES (8 themes)
  {
    id: "minimalist-white",
    name: "Minimalist White",
    category: "modern",
    colors: {
      primary: "#000000",
      secondary: "#6366F1",
      accent: "#8B5CF6",
      background: "#FFFFFF",
      text: "#1F2937",
      muted: "#9CA3AF",
      cardBackground: "#F9FAFB",
    },
    typography: {
      headingFont: "Inter",
      bodyFont: "Inter",
      headingWeight: "300",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "full-width",
      sectionSpacing: "spacious",
      borderRadius: "none",
    },
    visual: {
      cardStyle: "flat",
      decorativeElements: false,
      shadowStyle: "none",
      borderWidth: "none",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "square",
      buttonStyle: "square",
      timelineStyle: "horizontal",
    },
  },
  {
    id: "contemporary-dark",
    name: "Contemporary Dark",
    category: "modern",
    colors: {
      primary: "#FFFFFF",
      secondary: "#06B6D4",
      accent: "#0EA5E9",
      background: "#0F172A",
      text: "#F1F5F9",
      muted: "#64748B",
      cardBackground: "#1E293B",
      darkBackground: "#0F172A",
      darkText: "#F1F5F9",
      darkMuted: "#94A3B8",
      darkCardBackground: "#1E293B",
    },
    typography: {
      headingFont: "Space Grotesk",
      bodyFont: "Inter",
      headingWeight: "500",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "glass",
      decorativeElements: false,
      shadowStyle: "dramatic",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "rounded-square",
      buttonStyle: "pill",
      timelineStyle: "vertical",
    },
    sections: {
      alternatingBackground: "rgba(30, 41, 59, 0.3)",
    },
  },
  {
    id: "geometric-bold",
    name: "Geometric Bold",
    category: "modern",
    colors: {
      primary: "#DC2626",
      secondary: "#F59E0B",
      accent: "#8B5CF6",
      background: "#F8FAFC",
      text: "#1F2937",
      muted: "#6B7280",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Poppins",
      bodyFont: "Poppins",
      headingWeight: "700",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "magazine",
      sectionSpacing: "compact",
      borderRadius: "none",
    },
    visual: {
      cardStyle: "bordered",
      decorativeElements: true,
      shadowStyle: "dramatic",
      borderWidth: "thick",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "square",
      buttonStyle: "square",
      timelineStyle: "alternating",
    },
    sections: {
      alternatingBackground: "color-mix(in srgb, #DC2626 8%, transparent)",
    },
  },
  {
    id: "tech-gradient",
    name: "Tech Gradient",
    category: "modern",
    colors: {
      primary: "#4F46E5",
      secondary: "#06B6D4",
      accent: "#8B5CF6",
      background: "#F8FAFC",
      text: "#1E293B",
      muted: "#64748B",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "JetBrains Mono",
      bodyFont: "Inter",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "glass",
      decorativeElements: false,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "rounded-square",
      buttonStyle: "pill",
      timelineStyle: "horizontal",
    },
  },
  {
    id: "monochrome-modern",
    name: "Monochrome Modern",
    category: "modern",
    colors: {
      primary: "#374151",
      secondary: "#6B7280",
      accent: "#9CA3AF",
      background: "#F9FAFB",
      text: "#111827",
      muted: "#6B7280",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Roboto",
      bodyFont: "Roboto",
      headingWeight: "500",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "full-width",
      sectionSpacing: "spacious",
      borderRadius: "small",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: false,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "rounded",
      timelineStyle: "vertical",
    },
  },
  {
    id: "neon-cyber",
    name: "Neon Cyber",
    category: "modern",
    colors: {
      primary: "#00FF88",
      secondary: "#00BFFF",
      accent: "#FF1493",
      background: "#0A0A0A",
      text: "#FFFFFF",
      muted: "#888888",
      cardBackground: "#1A1A1A",
    },
    typography: {
      headingFont: "Orbitron",
      bodyFont: "Rajdhani",
      headingWeight: "700",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "none",
    },
    visual: {
      cardStyle: "bordered",
      decorativeElements: true,
      shadowStyle: "dramatic",
      borderWidth: "thick",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "square",
      buttonStyle: "square",
      timelineStyle: "horizontal",
    },
  },
  {
    id: "clean-slate",
    name: "Clean Slate",
    category: "modern",
    colors: {
      primary: "#1F2937",
      secondary: "#3B82F6",
      accent: "#10B981",
      background: "#FFFFFF",
      text: "#374151",
      muted: "#9CA3AF",
      cardBackground: "#F9FAFB",
    },
    typography: {
      headingFont: "Source Sans Pro",
      bodyFont: "Source Sans Pro",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "medium",
    },
    visual: {
      cardStyle: "flat",
      decorativeElements: false,
      shadowStyle: "none",
      borderWidth: "none",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "rounded-square",
      buttonStyle: "rounded",
      timelineStyle: "vertical",
    },
  },
  {
    id: "glass-morphism",
    name: "Glass Morphism",
    category: "modern",
    colors: {
      primary: "#6366F1",
      secondary: "#8B5CF6",
      accent: "#EC4899",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      text: "#FFFFFF",
      muted: "#E5E7EB",
      cardBackground: "rgba(255, 255, 255, 0.1)",
    },
    typography: {
      headingFont: "Nunito",
      bodyFont: "Nunito",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "glass",
      decorativeElements: false,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "pill",
      timelineStyle: "vertical",
    },
  },

  // NATURE THEMES (7 themes)
  {
    id: "ocean-memories",
    name: "Ocean Memories",
    category: "nature",
    colors: {
      primary: "#0891B2",
      secondary: "#06B6D4",
      accent: "#67E8F9",
      background: "#F0F9FF",
      text: "#0C4A6E",
      muted: "#0369A1",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Montserrat",
      bodyFont: "Open Sans",
      headingWeight: "500",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "pill",
      timelineStyle: "alternating",
    },
  },
  {
    id: "mountain-serenity",
    name: "Mountain Serenity",
    category: "nature",
    colors: {
      primary: "#78716C",
      secondary: "#A8A29E",
      accent: "#D6D3D1",
      background: "#FAFAF9",
      text: "#44403C",
      muted: "#78716C",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Merriweather",
      bodyFont: "Lato",
      headingWeight: "700",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "spacious",
      borderRadius: "medium",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "rounded-square",
      buttonStyle: "rounded",
      timelineStyle: "vertical",
    },
  },
  {
    id: "sunset-tribute",
    name: "Sunset Tribute",
    category: "nature",
    colors: {
      primary: "#EA580C",
      secondary: "#F97316",
      accent: "#FED7AA",
      background: "#FFF7ED",
      text: "#9A3412",
      muted: "#C2410C",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Libre Baskerville",
      bodyFont: "Source Serif Pro",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "pill",
      timelineStyle: "vertical",
    },
  },
  {
    id: "forest-whispers",
    name: "Forest Whispers",
    category: "nature",
    colors: {
      primary: "#166534",
      secondary: "#16A34A",
      accent: "#84CC16",
      background: "#F0FDF4",
      text: "#14532D",
      muted: "#15803D",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Crimson Text",
      bodyFont: "Lora",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "rounded",
      timelineStyle: "vertical",
    },
  },
  {
    id: "lavender-fields",
    name: "Lavender Fields",
    category: "nature",
    colors: {
      primary: "#7C3AED",
      secondary: "#A855F7",
      accent: "#C4B5FD",
      background: "#FAF5FF",
      text: "#581C87",
      muted: "#7C3AED",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Dancing Script",
      bodyFont: "Lato",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "pill",
      timelineStyle: "vertical",
    },
  },
  {
    id: "autumn-leaves",
    name: "Autumn Leaves",
    category: "nature",
    colors: {
      primary: "#B45309",
      secondary: "#D97706",
      accent: "#FBBF24",
      background: "#FFFBEB",
      text: "#92400E",
      muted: "#A16207",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Playfair Display",
      bodyFont: "Source Serif Pro",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "medium",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "rounded",
      timelineStyle: "alternating",
    },
  },
  {
    id: "cherry-blossom",
    name: "Cherry Blossom",
    category: "nature",
    colors: {
      primary: "#BE185D",
      secondary: "#EC4899",
      accent: "#F9A8D4",
      background: "#FDF2F8",
      text: "#9D174D",
      muted: "#BE185D",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Noto Serif",
      bodyFont: "Noto Sans",
      headingWeight: "500",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "pill",
      timelineStyle: "vertical",
    },
  },

  // ARTISTIC THEMES (7 themes)
  {
    id: "watercolor-dreams",
    name: "Watercolor Dreams",
    category: "artistic",
    colors: {
      primary: "#8B5CF6",
      secondary: "#06B6D4",
      accent: "#F472B6",
      background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
      text: "#374151",
      muted: "#6B7280",
      cardBackground: "rgba(255, 255, 255, 0.8)",
    },
    typography: {
      headingFont: "Pacifico",
      bodyFont: "Quicksand",
      headingWeight: "400",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "glass",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "pill",
      timelineStyle: "alternating",
    },
  },
  {
    id: "vintage-newspaper",
    name: "Vintage Newspaper",
    category: "artistic",
    colors: {
      primary: "#374151",
      secondary: "#6B7280",
      accent: "#D1D5DB",
      background: "#F9FAFB",
      text: "#1F2937",
      muted: "#6B7280",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Playfair Display",
      bodyFont: "Crimson Text",
      headingWeight: "700",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "magazine",
      sectionSpacing: "compact",
      borderRadius: "none",
    },
    visual: {
      cardStyle: "bordered",
      decorativeElements: true,
      shadowStyle: "none",
      borderWidth: "medium",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "square",
      buttonStyle: "square",
      timelineStyle: "vertical",
    },
  },
  {
    id: "art-deco-gold",
    name: "Art Deco Gold",
    category: "artistic",
    colors: {
      primary: "#D97706",
      secondary: "#F59E0B",
      accent: "#FCD34D",
      background: "#1F2937",
      text: "#F9FAFB",
      muted: "#D1D5DB",
      cardBackground: "#374151",
    },
    typography: {
      headingFont: "Cinzel",
      bodyFont: "Cormorant Garamond",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "spacious",
      borderRadius: "none",
    },
    visual: {
      cardStyle: "bordered",
      decorativeElements: true,
      shadowStyle: "dramatic",
      borderWidth: "thick",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "square",
      buttonStyle: "square",
      timelineStyle: "alternating",
    },
  },
  {
    id: "stained-glass",
    name: "Stained Glass",
    category: "artistic",
    colors: {
      primary: "#7C2D12",
      secondary: "#DC2626",
      accent: "#F59E0B",
      background: "#FEF7ED",
      text: "#7C2D12",
      muted: "#A16207",
      cardBackground: "rgba(255, 255, 255, 0.9)",
    },
    typography: {
      headingFont: "Uncial Antiqua",
      bodyFont: "Crimson Text",
      headingWeight: "400",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "medium",
    },
    visual: {
      cardStyle: "glass",
      decorativeElements: true,
      shadowStyle: "dramatic",
      borderWidth: "thin",
      glowEffect: true,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "rounded",
      timelineStyle: "vertical",
    },
  },
  {
    id: "impressionist-soft",
    name: "Impressionist Soft",
    category: "artistic",
    colors: {
      primary: "#6366F1",
      secondary: "#A855F7",
      accent: "#F472B6",
      background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
      text: "#4C1D95",
      muted: "#7C3AED",
      cardBackground: "rgba(255, 255, 255, 0.7)",
    },
    typography: {
      headingFont: "Dancing Script",
      bodyFont: "Lato",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "normal",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "glass",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "pill",
      timelineStyle: "alternating",
    },
  },
  {
    id: "abstract-modern",
    name: "Abstract Modern",
    category: "artistic",
    colors: {
      primary: "#EC4899",
      secondary: "#8B5CF6",
      accent: "#06B6D4",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      text: "#FFFFFF",
      muted: "#E5E7EB",
      cardBackground: "rgba(255, 255, 255, 0.1)",
    },
    typography: {
      headingFont: "Righteous",
      bodyFont: "Nunito",
      headingWeight: "400",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "full-width",
      sectionSpacing: "compact",
      borderRadius: "large",
    },
    visual: {
      cardStyle: "glass",
      decorativeElements: true,
      shadowStyle: "dramatic",
      borderWidth: "thin",
      glowEffect: true,
    },
    components: {
      profilePhotoShape: "rounded-square",
      buttonStyle: "pill",
      timelineStyle: "horizontal",
    },
  },
  {
    id: "renaissance-classic",
    name: "Renaissance Classic",
    category: "artistic",
    colors: {
      primary: "#92400E",
      secondary: "#D97706",
      accent: "#F59E0B",
      background: "#FFFBEB",
      text: "#78350F",
      muted: "#A16207",
      cardBackground: "#FFFFFF",
    },
    typography: {
      headingFont: "Cinzel Decorative",
      bodyFont: "Crimson Text",
      headingWeight: "600",
      bodyWeight: "400",
    },
    layout: {
      containerStyle: "centered",
      sectionSpacing: "spacious",
      borderRadius: "small",
    },
    visual: {
      cardStyle: "elevated",
      decorativeElements: true,
      shadowStyle: "soft",
      borderWidth: "thin",
      glowEffect: false,
    },
    components: {
      profilePhotoShape: "circle",
      buttonStyle: "rounded",
      timelineStyle: "vertical",
    },
  },
];

// Helper functions
export const getThemeById = (id: string): MemorialTheme | undefined => {
  return memorialThemes.find((theme) => theme.id === id);
};

export const getThemesByCategory = (
  category: MemorialTheme["category"]
): MemorialTheme[] => {
  return memorialThemes.filter((theme) => theme.category === category);
};

export const getAllThemes = (): MemorialTheme[] => {
  return memorialThemes;
};

export const getDefaultTheme = (): MemorialTheme => {
  return memorialThemes[0]; // Traditional Elegance as default
};

// CSS Variable Generator
export const generateThemeCSS = (theme: MemorialTheme): string => {
  return `
    --theme-primary: ${theme.colors.primary};
    --theme-secondary: ${theme.colors.secondary};
    --theme-accent: ${theme.colors.accent};
    --theme-background: ${theme.colors.background};
    --theme-text: ${theme.colors.text};
    --theme-muted: ${theme.colors.muted};
    --theme-card-background: ${theme.colors.cardBackground};
    --theme-heading-font: ${theme.typography.headingFont};
    --theme-body-font: ${theme.typography.bodyFont};
    --theme-heading-weight: ${theme.typography.headingWeight};
    --theme-body-weight: ${theme.typography.bodyWeight};
    --theme-border-radius: ${
      theme.layout.borderRadius === "none"
        ? "0"
        : theme.layout.borderRadius === "small"
        ? "0.5rem"
        : theme.layout.borderRadius === "medium"
        ? "1rem"
        : "1.5rem"
    };
    --theme-section-padding: ${
      theme.layout.sectionSpacing === "compact"
        ? "2rem 1rem"
        : theme.layout.sectionSpacing === "spacious"
        ? "4rem 1rem"
        : "3rem 1rem"
    };
    --theme-border-width: ${
      theme.visual.borderWidth === "none"
        ? "0"
        : theme.visual.borderWidth === "thin"
        ? "1px"
        : theme.visual.borderWidth === "medium"
        ? "2px"
        : "3px"
    };
    --theme-shadow: ${
      theme.visual.shadowStyle === "none"
        ? "none"
        : theme.visual.shadowStyle === "soft"
        ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
        : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
    };
    --theme-alternating-bg: ${
      theme.sections?.alternatingBackground ||
      "color-mix(in srgb, var(--theme-primary) 8%, transparent)"
    };
  `;
};
