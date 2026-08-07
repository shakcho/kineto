# Graph Report - .  (2026-06-05)

## Corpus Check
- Corpus is ~38,862 words - fits in a single context window. You may not need a graph.

## Summary
- 680 nodes · 1388 edges · 50 communities (34 shown, 16 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.83)
- Token cost: 38,000 input · 2,745 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Component Demos|Component Demos]]
- [[_COMMUNITY_Layout & Page Sections|Layout & Page Sections]]
- [[_COMMUNITY_Landing Page Sections|Landing Page Sections]]
- [[_COMMUNITY_Input & Overlay Components|Input & Overlay Components]]
- [[_COMMUNITY_Docs Site & Registry|Docs Site & Registry]]
- [[_COMMUNITY_Runtime Deps (Radix)|Runtime Deps (Radix)]]
- [[_COMMUNITY_Animation Design Principles|Animation Design Principles]]
- [[_COMMUNITY_Settings & Tabs|Settings & Tabs]]
- [[_COMMUNITY_TypeScript Config|TypeScript Config]]
- [[_COMMUNITY_Command & Dialog|Command & Dialog]]
- [[_COMMUNITY_Chart Components|Chart Components]]
- [[_COMMUNITY_Avatar & Team|Avatar & Team]]
- [[_COMMUNITY_Dev Dependencies|Dev Dependencies]]
- [[_COMMUNITY_Root Layout & Theming|Root Layout & Theming]]
- [[_COMMUNITY_Toast System|Toast System]]
- [[_COMMUNITY_Dashboard & Stats|Dashboard & Stats]]
- [[_COMMUNITY_Package Manifest|Package Manifest]]
- [[_COMMUNITY_Carousel|Carousel]]
- [[_COMMUNITY_Accordion & FAQ|Accordion & FAQ]]
- [[_COMMUNITY_Footer & Data Table|Footer & Data Table]]
- [[_COMMUNITY_Build Scripts|Build Scripts]]
- [[_COMMUNITY_Drawer|Drawer]]
- [[_COMMUNITY_Blog & Tags|Blog & Tags]]
- [[_COMMUNITY_Library TS Config|Library TS Config]]
- [[_COMMUNITY_Metrics & Animated Number|Metrics & Animated Number]]
- [[_COMMUNITY_Skills Lockfile|Skills Lockfile]]
- [[_COMMUNITY_Alert|Alert]]
- [[_COMMUNITY_Dropdown Menu|Dropdown Menu]]
- [[_COMMUNITY_Donut Chart|Donut Chart]]
- [[_COMMUNITY_Sidebar|Sidebar]]
- [[_COMMUNITY_Design Philosophy (Emil)|Design Philosophy (Emil)]]
- [[_COMMUNITY_Package Exports|Package Exports]]
- [[_COMMUNITY_tsup Build Config|tsup Build Config]]
- [[_COMMUNITY_Peer Dependencies|Peer Dependencies]]
- [[_COMMUNITY_Local Settings|Local Settings]]
- [[_COMMUNITY_Repository Metadata|Repository Metadata]]
- [[_COMMUNITY_Radio Group|Radio Group]]
- [[_COMMUNITY_Skeleton|Skeleton]]
- [[_COMMUNITY_Tooltip|Tooltip]]
- [[_COMMUNITY_Button & Transition Feedback|Button & Transition Feedback]]
- [[_COMMUNITY_Clip-path & WAAPI|Clip-path & WAAPI]]
- [[_COMMUNITY_Gesture & Momentum|Gesture & Momentum]]
- [[_COMMUNITY_Next.js Config|Next.js Config]]
- [[_COMMUNITY_PostCSS Config|PostCSS Config]]
- [[_COMMUNITY_Button Group|Button Group]]
- [[_COMMUNITY_Slider|Slider]]
- [[_COMMUNITY_Asymmetric Timing|Asymmetric Timing]]
- [[_COMMUNITY_Scale-Zero Rule|Scale-Zero Rule]]
- [[_COMMUNITY_@starting-style Enter|@starting-style Enter]]
- [[_COMMUNITY_translateY Percentages|translateY Percentages]]

## God Nodes (most connected - your core abstractions)
1. `cn()` - 99 edges
2. `fadeUp` - 24 edges
3. `staggerContainer()` - 24 edges
4. `viewportOnce` - 19 edges
5. `compilerOptions` - 18 edges
6. `Button` - 15 edges
7. `scripts` - 10 edges
8. `Avatar` - 7 edges
9. `AvatarImage` - 7 edges
10. `AvatarFallback` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Systematic Animation System` --semantically_similar_to--> `Stagger Animations`  [INFERRED] [semantically similar]
  README.md → .agents/skills/emil-design-eng/SKILL.md
- `motion-presets.ts (Animation Tokens)` --semantically_similar_to--> `Custom Easing Curves`  [INFERRED] [semantically similar]
  README.md → .agents/skills/emil-design-eng/SKILL.md
- `One Engine (No CSS Keyframes)` --semantically_similar_to--> `CSS Transitions Over Keyframes`  [INFERRED] [semantically similar]
  README.md → .agents/skills/emil-design-eng/SKILL.md
- `Transform and Opacity Only Principle` --semantically_similar_to--> `Animate Only Transform and Opacity`  [INFERRED] [semantically similar]
  README.md → .agents/skills/emil-design-eng/SKILL.md
- `prefers-reduced-motion Support` --semantically_similar_to--> `prefers-reduced-motion Accessibility`  [INFERRED] [semantically similar]
  README.md → .agents/skills/emil-design-eng/SKILL.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Animation Decision Framework Components** — emil_design_eng_skill_animation_decision_framework, emil_design_eng_skill_custom_easing_curves, emil_design_eng_skill_perceived_performance [EXTRACTED 1.00]
- **Motion Blocks Core Design Pillars** — readme_motion_blocks, readme_copy_paste_workflow, readme_css_variable_theming, readme_animation_system [EXTRACTED 1.00]
- **Performant Animation Principles** — readme_transform_opacity_only, emil_design_eng_skill_transform_opacity_only, emil_design_eng_skill_css_beats_js_under_load, readme_one_engine [INFERRED 0.75]

## Communities (50 total, 16 thin omitted)

### Community 0 - "Component Demos"
Cohesion: 0.02
Nodes (4): demoColumns, DemoDeal, demoDeals, revenueData

### Community 1 - "Layout & Page Sections"
Cohesion: 0.05
Nodes (53): Banner, BannerProps, bannerVariants, ContactSection, ContactSectionProps, NavBar, NavBarProps, NavCta (+45 more)

### Community 2 - "Landing Page Sections"
Cohesion: 0.06
Nodes (35): CtaLink, CTASection, CTASectionProps, FAQSection, columnClasses, Feature, FeatureGrid, FeatureGridProps (+27 more)

### Community 3 - "Input & Overlay Components"
Cohesion: 0.06
Nodes (30): cn(), CodeBlock(), CodeBlockProps, ComponentPreview(), ComponentPreviewProps, BreadcrumbItem, Breadcrumbs, BreadcrumbsProps (+22 more)

### Community 4 - "Docs Site & Registry"
Cohesion: 0.08
Nodes (25): Testimonial, TestimonialMarquee, TestimonialMarqueeProps, metadata, getSource(), getHighlighter(), highlightCode(), categories (+17 more)

### Community 5 - "Runtime Deps (Radix)"
Cohesion: 0.08
Nodes (26): dependencies, class-variance-authority, clsx, cmdk, embla-carousel-react, lucide-react, @radix-ui/react-accordion, @radix-ui/react-avatar (+18 more)

### Community 6 - "Animation Design Principles"
Cohesion: 0.09
Nodes (24): Animation Decision Framework, CSS Animations Beat JS Under Load, Custom Easing Curves, Good Defaults Over Options, Animation Interruptibility, Motion (Framer Motion), Perceived Performance, prefers-reduced-motion Accessibility (+16 more)

### Community 7 - "Settings & Tabs"
Cohesion: 0.12
Nodes (15): SettingsPage, SettingsPageProps, PageHeader, PageHeaderProps, Separator, Switch, Tabs(), TabsContent (+7 more)

### Community 8 - "TypeScript Config"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, incremental, isolatedModules, jsx, lib (+13 more)

### Community 9 - "Command & Dialog"
Cohesion: 0.12
Nodes (17): Command, CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator (+9 more)

### Community 10 - "Chart Components"
Cohesion: 0.12
Nodes (12): AreaChart, AreaChartProps, DEFAULT_COLORS, BarChart, BarChartProps, DEFAULT_COLORS, ChartTooltip(), ChartTooltipItem (+4 more)

### Community 11 - "Avatar & Team"
Cohesion: 0.15
Nodes (13): columnClasses, TeamMember, TeamSection, TeamSectionProps, columnClasses, GridTestimonial, TestimonialGridProps, interaction (+5 more)

### Community 12 - "Dev Dependencies"
Cohesion: 0.13
Nodes (15): devDependencies, esbuild-plugin-preserve-directives, motion, next, postcss, react, react-dom, shiki (+7 more)

### Community 13 - "Root Layout & Theming"
Cohesion: 0.19
Nodes (8): fontBody, fontDisplay, fontMono, metadata, Providers(), SiteFooter(), SiteHeader(), ThemeToggle()

### Community 14 - "Toast System"
Cohesion: 0.19
Nodes (13): dismissToast(), emit(), iconColor, icons, items, listeners, toast(), Toaster() (+5 more)

### Community 15 - "Dashboard & Stats"
Cohesion: 0.18
Nodes (11): columns, DashboardShowcaseProps, DealRow, deals, statusVariant, columnClasses, StatCard, StatCardProps (+3 more)

### Community 16 - "Package Manifest"
Cohesion: 0.15
Nodes (12): author, description, files, homepage, keywords, license, main, module (+4 more)

### Community 17 - "Carousel"
Cohesion: 0.17
Nodes (10): Carousel, CarouselContent, CarouselContext, CarouselContextValue, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious (+2 more)

### Community 18 - "Accordion & FAQ"
Cohesion: 0.25
Nodes (8): FaqItem, FAQSectionProps, Accordion(), AccordionContent, AccordionItem, AccordionItemContext, AccordionOpenContext, AccordionTrigger

### Community 19 - "Footer & Data Table"
Cohesion: 0.22
Nodes (9): FooterColumn, FooterSection, FooterSectionProps, alignClass, DataTable(), DataTableColumn, DataTableProps, staggerContainer() (+1 more)

### Community 20 - "Build Scripts"
Cohesion: 0.20
Nodes (10): scripts, build, build:lib, dev, lint, pack:dry, prepublishOnly, start (+2 more)

### Community 21 - "Drawer"
Cohesion: 0.22
Nodes (9): Drawer(), DrawerContent, DrawerContentProps, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOpenContext, DrawerTitle (+1 more)

### Community 22 - "Blog & Tags"
Cohesion: 0.25
Nodes (6): BlogPost, BlogSection, BlogSectionProps, Tag, TagProps, tagVariants

### Community 23 - "Library TS Config"
Cohesion: 0.22
Nodes (8): compilerOptions, incremental, jsx, noEmit, plugins, exclude, extends, include

### Community 24 - "Metrics & Animated Number"
Cohesion: 0.29
Nodes (6): Metric, MetricsSection, MetricsSectionProps, fadeUp, AnimatedNumber, AnimatedNumberProps

### Community 25 - "Skills Lockfile"
Cohesion: 0.25
Nodes (7): computedHash, skillPath, source, sourceType, skills, emil-design-eng, version

### Community 26 - "Alert"
Cohesion: 0.29
Nodes (6): Alert, AlertProps, AlertVariant, alertVariants, defaultIcons, iconColor

### Community 27 - "Dropdown Menu"
Cohesion: 0.29
Nodes (6): DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut()

### Community 28 - "Donut Chart"
Cohesion: 0.33
Nodes (4): DEFAULT_COLORS, DonutChart, DonutChartProps, DonutSegment

### Community 29 - "Sidebar"
Cohesion: 0.33
Nodes (4): Sidebar, SidebarItem, SidebarProps, SidebarSection

### Community 30 - "Design Philosophy (Emil)"
Cohesion: 0.40
Nodes (5): Beauty is Leverage, Emil Kowalski Design Engineering Philosophy, Origin-Aware Popovers, Taste is Trained Not Innate, Unseen Details Compound

### Community 31 - "Package Exports"
Cohesion: 0.40
Nodes (5): exports, ./package.json, ./styles.css, import, types

### Community 33 - "Peer Dependencies"
Cohesion: 0.50
Nodes (4): peerDependencies, motion, react, react-dom

### Community 35 - "Repository Metadata"
Cohesion: 0.67
Nodes (3): repository, type, url

## Knowledge Gaps
- **263 isolated node(s):** `allow`, `nextConfig`, `name`, `version`, `description` (+258 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Input & Overlay Components` to `Layout & Page Sections`, `Landing Page Sections`, `Docs Site & Registry`, `Settings & Tabs`, `Command & Dialog`, `Chart Components`, `Avatar & Team`, `Root Layout & Theming`, `Toast System`, `Dashboard & Stats`, `Carousel`, `Accordion & FAQ`, `Footer & Data Table`, `Drawer`, `Blog & Tags`, `Metrics & Animated Number`, `Alert`, `Dropdown Menu`, `Donut Chart`, `Sidebar`, `Radio Group`, `Skeleton`, `Tooltip`, `Button Group`, `Slider`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Why does `ThemeToggle()` connect `Root Layout & Theming` to `Input & Overlay Components`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Runtime Deps (Radix)` to `Package Manifest`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `allow`, `nextConfig`, `name` to the rest of the system?**
  _268 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Component Demos` be split into smaller, more focused modules?**
  _Cohesion score 0.024691358024691357 - nodes in this community are weakly interconnected._
- **Should `Layout & Page Sections` be split into smaller, more focused modules?**
  _Cohesion score 0.05443037974683544 - nodes in this community are weakly interconnected._
- **Should `Landing Page Sections` be split into smaller, more focused modules?**
  _Cohesion score 0.06028368794326241 - nodes in this community are weakly interconnected._