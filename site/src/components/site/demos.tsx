"use client";

import * as React from "react";
import {
  AreaChart,
  BarChart,
  ChartTooltip,
  DashboardShowcase,
  DataTable,
  DataTableColumn,
  DonutChart,
  LineChart,
  LogoCloud,
  Sidebar,
  StatCard,
  StatGrid,
} from "@/index";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Activity,
  Bell,
  ChevronDown,
  CreditCard,
  FileText,
  Folder,
  Gem,
  Hexagon,
  Home,
  Inbox,
  LayoutGrid,
  Palette,
  Plus,
  Settings,
  ShieldCheck,
  Sparkles,
  Spline,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, TableScroll } from "@/components/ui/table";
import { Toolbar, ToolbarButton, ToolbarLink, ToolbarSeparator, ToolbarToggleGroup, ToolbarToggleItem } from "@/components/ui/toolbar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Field, FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field";
import { Combobox, MultiCombobox } from "@/components/ui/combobox";
import { InputGroup, InputGroupTextarea } from "@/components/ui/input-group";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Text, Title } from "@/components/ui/typography";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Tag } from "@/components/ui/tag";
import { ButtonGroup } from "@/components/ui/button-group";
import { FeaturedIcon } from "@/components/ui/featured-icon";
import { GradientBorder } from "@/components/ui/gradient-border";
import { GradientText } from "@/components/ui/gradient-text";
import { Alert } from "@/components/ui/alert";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Pagination } from "@/components/ui/pagination";
import { ProgressSteps } from "@/components/ui/progress-steps";
import { EmptyState } from "@/components/ui/empty-state";
import { Spinner } from "@/components/ui/spinner";
import { PageHeader } from "@/components/ui/page-header";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { Container } from "@/components/ui/container";
import { Stack } from "@/components/ui/stack";
import { Flex } from "@/components/ui/flex";
import { Grid } from "@/components/ui/grid";
import { Spacer } from "@/components/ui/spacer";
import { RelativeTime } from "@/components/ui/relative-time";
import { StatusDot } from "@/components/ui/status-dot";
import { Truncate } from "@/components/ui/truncate";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Masonry } from "@/components/ui/masonry";
import { Dock, DockItem } from "@/components/ui/dock";
import { InlineEdit } from "@/components/ui/inline-edit";
import { CopyButton } from "@/components/ui/copy-button";
import { Kbd } from "@/components/ui/kbd";
import { CodeBlock } from "@/components/ui/code-block";
import { Confetti, type ConfettiHandle } from "@/components/ui/confetti";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { NotificationCenter } from "@/components/ui/notification-center";
import { ContentDivider } from "@/components/ui/content-divider";
import { Toaster, toast } from "@/components/ui/toast";
import { Rating } from "@/components/ui/rating";
import { VerificationCodeInput } from "@/components/ui/verification-code-input";
import { SocialButton } from "@/components/ui/social-button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ColorPicker } from "@/components/ui/color-picker";
import { FileType, getFileType } from "@/components/ui/file-type";
import { FileUploader } from "@/components/ui/file-uploader";
import { TreeView } from "@/components/ui/tree-view";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Calendar } from "@/components/ui/calendar";
import { DatePicker } from "@/components/ui/date-picker";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  useForm,
  useWatch,
} from "@/components/ui/form";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

/* ---- Primitives ------------------------------------------------------------------------------ */

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Get started</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="gradient">Gradient</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}

export function CardDemo() {
  return (
    <div className="mx-auto max-w-sm">
      <Card hoverable>
        <CardHeader>
          <CardTitle>Atmospheric depth</CardTitle>
          <CardDescription>
            Hover to feel the standardized lift — one spring token, every surface.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Cards read from the same CSS variables as everything else.
        </CardContent>
        <CardFooter>
          <Button size="sm">Learn more</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export function BentoGridDemo() {
  return (
    <BentoGrid columns={3} className="w-full">
      <BentoCard
        colSpan={2}
        icon={TrendingUp}
        title="Built to scale"
        description="Tiles span columns and rows to build an editorial rhythm — no fixed template."
      >
        <div className="mt-auto pt-6">
          <AnimatedNumber
            value={128_400}
            format={(n) => `$${Math.round(n).toLocaleString()}`}
            className="font-display text-4xl font-semibold tracking-tight"
          />
          <p className="text-sm text-muted-foreground">Revenue this quarter</p>
        </div>
      </BentoCard>

      <BentoCard
        rowSpan={2}
        icon={Activity}
        title="Realtime"
        description="A tall tile is just rowSpan={2} — perfect for a feed or a chart."
      >
        <div className="mt-auto flex items-end gap-1.5">
          {[40, 65, 50, 80, 60, 95, 72].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-brand/70"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </BentoCard>

      <BentoCard icon={ShieldCheck} title="Secure" description="Radix under the hood." />

      <BentoCard icon={Palette} title="Themeable" description="HSL tokens, light & dark." />
    </BentoGrid>
  );
}

export function ConfettiDemo() {
  const confetti = React.useRef<ConfettiHandle>(null);
  return (
    <div className="flex flex-col items-center gap-3">
      <Confetti ref={confetti} />
      <Button
        variant="brand"
        size="lg"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          confetti.current?.fire({ origin: { x: r.x + r.width / 2, y: r.y + r.height / 2 } });
        }}
      >
        Celebrate 🎉
      </Button>
      <p className="text-xs text-muted-foreground">
        Fire from any event via the ref — here, a button click.
      </p>
    </div>
  );
}

export function ThemeSwitcherDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <ThemeSwitcher />
      <p className="text-xs text-muted-foreground">
        System · Light · Dark — watch the circular reveal. (This controls the docs theme.)
      </p>
    </div>
  );
}

export function NotificationCenterDemo() {
  const now = Date.now();
  return (
    <NotificationCenter
      unread
      items={[
        {
          tag: "New",
          title: "Bento & Masonry layouts",
          description: "Two new ways to build editorial grids.",
          date: now - 2 * 60 * 60 * 1000,
        },
        {
          tag: "Improved",
          title: "Subtler card hover",
          description: "Cards now scale gently instead of lifting.",
          date: now - 26 * 60 * 60 * 1000,
        },
        {
          tag: "Fix",
          title: "Tooltip on truncated text",
          description: "Only shows when the label is actually clipped.",
          date: now - 5 * 24 * 60 * 60 * 1000,
        },
      ]}
    />
  );
}

export function ScrollAreaDemo() {
  const tags = [
    "Design", "Engineering", "Product", "Marketing", "Sales", "Support",
    "Research", "Operations", "Finance", "Legal", "People", "Security",
  ];
  return (
    <ScrollArea className="mx-auto h-52 w-full max-w-xs rounded-xl border border-border">
      <div className="flex flex-col p-2">
        {tags.map((t) => (
          <div key={t} className="rounded-lg px-3 py-2.5 text-sm hover:bg-muted">
            {t}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

export function MasonryDemo() {
  const heights = [120, 80, 160, 100, 140, 90, 110, 170, 96];
  return (
    <Masonry columns={3} gap="md" className="w-full">
      {heights.map((h, i) => (
        <div
          key={i}
          className="flex items-end rounded-xl border border-border bg-card p-4 shadow-soft"
          style={{ height: h }}
        >
          <span className="font-display text-sm font-semibold text-muted-foreground">{i + 1}</span>
        </div>
      ))}
    </Masonry>
  );
}

export function DockDemo() {
  const icons = [Home, Inbox, Folder, LayoutGrid, Settings, Bell];
  return (
    <Dock>
      {icons.map((Icon, i) => (
        <DockItem key={i}>
          <Icon />
        </DockItem>
      ))}
    </Dock>
  );
}

export function InlineEditDemo() {
  const [value, setValue] = React.useState("Untitled project");
  return (
    <div className="mx-auto w-full max-w-xs text-lg font-medium">
      <InlineEdit
        value={value}
        onSave={async (next) => {
          await new Promise((r) => setTimeout(r, 600)); // pretend to persist
          setValue(next);
        }}
      />
      <p className="mt-3 px-2 text-xs text-muted-foreground">Click the text to edit · Enter saves · Esc cancels</p>
    </div>
  );
}

export function CopyButtonDemo() {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 px-3 py-2">
      <code className="font-mono text-sm">npm i kineto</code>
      <CopyButton value="npm i kineto" />
    </div>
  );
}

export function KbdDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
      <span className="inline-flex items-center gap-1">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </span>
      <span className="inline-flex items-center gap-1">
        <Kbd>⇧</Kbd>
        <Kbd>⌘</Kbd>
        <Kbd>P</Kbd>
      </span>
      <Kbd>Esc</Kbd>
      <Kbd size="lg">Enter</Kbd>
    </div>
  );
}

export function CodeBlockDemo() {
  const code = `import { Button } from "kineto";

export function Save() {
  return <Button variant="brand">Save changes</Button>;
}`;
  return (
    <div className="mx-auto w-full max-w-lg">
      <CodeBlock
        code={code}
        filename="save.tsx"
        language="tsx"
        showLineNumbers
        highlightLines={[4]}
      />
    </div>
  );
}

export function RelativeTimeDemo() {
  const now = Date.now();
  const rows: { label: string; date: number }[] = [
    { label: "Posted", date: now - 8 * 1000 },
    { label: "Edited", date: now - 22 * 60 * 1000 },
    { label: "Deployed", date: now - 2 * 60 * 60 * 1000 },
    { label: "Joined", date: now - 3 * 24 * 60 * 60 * 1000 },
    { label: "Created", date: now - 5 * 7 * 24 * 60 * 60 * 1000 },
  ];
  return (
    <Stack gap="sm" className="mx-auto w-full max-w-xs">
      {rows.map((r) => (
        <Flex key={r.label} justify="between" align="center" className="text-sm">
          <span className="text-muted-foreground">{r.label}</span>
          <RelativeTime date={r.date} className="cursor-default font-medium tabular-nums" />
        </Flex>
      ))}
      <p className="pt-1 text-center text-xs text-muted-foreground">Hover any value for the exact time.</p>
    </Stack>
  );
}

export function StatusDotDemo() {
  return (
    <Flex align="center" justify="center" gap="xl" wrap className="w-full">
      <Flex direction="col" align="center" gap="sm">
        <StatusDot status="online" ping />
        <span className="text-xs text-muted-foreground">online</span>
      </Flex>
      <Flex direction="col" align="center" gap="sm">
        <StatusDot status="away" />
        <span className="text-xs text-muted-foreground">away</span>
      </Flex>
      <Flex direction="col" align="center" gap="sm">
        <StatusDot status="busy" />
        <span className="text-xs text-muted-foreground">busy</span>
      </Flex>
      <Flex direction="col" align="center" gap="sm">
        <StatusDot status="offline" />
        <span className="text-xs text-muted-foreground">offline</span>
      </Flex>

      {/* Overlaid on an avatar — the natural pairing. */}
      <div className="relative inline-flex">
        <Avatar>
          <AvatarImage src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=faces&q=80&auto=format" />
          <AvatarFallback>SK</AvatarFallback>
        </Avatar>
        <StatusDot
          status="online"
          size="lg"
          ring
          ping
          className="absolute bottom-0 right-0"
        />
      </div>
    </Flex>
  );
}

export function TruncateDemo() {
  return (
    <Stack gap="md" className="mx-auto w-full max-w-[18rem]">
      <div className="rounded-lg border border-border p-3">
        <Truncate className="font-medium">
          This is a long single line that will clip and reveal a tooltip on hover
        </Truncate>
      </div>
      <div className="rounded-lg border border-border p-3">
        <Truncate lines={2} className="text-sm text-muted-foreground">
          A two-line clamp: once the copy runs past the second line it gets an ellipsis and the full
          text shows up in a tooltip — but only when it actually overflows.
        </Truncate>
      </div>
      <div className="rounded-lg border border-border p-3">
        <Truncate className="font-medium">Short — no tooltip</Truncate>
      </div>
    </Stack>
  );
}

function LayoutBox({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-border bg-primary/10 px-4 py-3 text-sm font-medium text-primary">
      {children}
    </div>
  );
}

export function StackDemo() {
  return (
    <Stack gap="md" className="mx-auto w-full max-w-xs">
      <LayoutBox>First</LayoutBox>
      <LayoutBox>Second</LayoutBox>
      <LayoutBox>Third</LayoutBox>
    </Stack>
  );
}

export function FlexDemo() {
  return (
    <Flex align="center" justify="between" gap="md" className="w-full rounded-xl border border-border bg-muted/30 p-4">
      <LayoutBox>Logo</LayoutBox>
      <Flex gap="sm">
        <LayoutBox>Docs</LayoutBox>
        <LayoutBox>Pricing</LayoutBox>
      </Flex>
      <Spacer grow axis="horizontal" />
      <LayoutBox>Sign in</LayoutBox>
    </Flex>
  );
}

export function GridDemo() {
  return (
    <Grid cols={2} gap="md" className="w-full md:grid-cols-3">
      {["01", "02", "03", "04", "05", "06"].map((n) => (
        <LayoutBox key={n}>{n}</LayoutBox>
      ))}
    </Grid>
  );
}

export function SpacerDemo() {
  return (
    <div className="mx-auto w-full max-w-xs">
      <Stack gap="none">
        <LayoutBox>Above</LayoutBox>
        <Spacer size="xl" />
        <LayoutBox>48px gap below — set by size=&quot;xl&quot;</LayoutBox>
      </Stack>
    </div>
  );
}

export function ContainerDemo() {
  return (
    <div className="w-full">
      <Container
        size="sm"
        className="rounded-xl border border-dashed border-border bg-muted/30 py-8 text-center"
      >
        <p className="font-display text-lg font-semibold tracking-tight">
          Centered content column
        </p>
        <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
          A consistent max width with responsive gutters. Switch the <code className="font-mono text-xs">size</code> prop
          to go from reading width up to full-bleed.
        </p>
      </Container>
    </div>
  );
}

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success" dot>
        Complete
      </Badge>
      <Badge variant="warning" dot>
        In process
      </Badge>
      <Badge variant="destructive" dot>
        Failed
      </Badge>
      <Badge variant="gradient">Gradient</Badge>
    </div>
  );
}

export function InputDemo() {
  return (
    <div className="mx-auto grid w-full max-w-sm gap-2">
      <Label htmlFor="demo-email">Work email</Label>
      <Input id="demo-email" type="email" placeholder="you@company.com" />
      <p className="text-xs text-muted-foreground">
        We&apos;ll never share your email.
      </p>
    </div>
  );
}

export function SeparatorDemo() {
  return (
    <div className="mx-auto max-w-sm">
      <div className="space-y-1">
        <h4 className="font-display text-sm font-semibold">Kineto</h4>
        <p className="text-sm text-muted-foreground">Source-owned components.</p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>GitHub</span>
      </div>
    </div>
  );
}

export function SwitchDemo() {
  return (
    <div className="flex items-center justify-center gap-3">
      <Switch id="demo-switch" defaultChecked />
      <Label htmlFor="demo-switch">Enable animations</Label>
    </div>
  );
}

export function TooltipDemo() {
  return (
    <div className="flex justify-center">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Springs out from the trigger</TooltipContent>
      </Tooltip>
    </div>
  );
}

export function AvatarDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Avatar>
        <AvatarImage
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&crop=faces&q=80&auto=format"
          alt="User"
        />
        <AvatarFallback>MB</AvatarFallback>
      </Avatar>
      <AvatarGroup max={3}>
        <Avatar title="Ana Ruiz">
          <AvatarFallback>AR</AvatarFallback>
        </Avatar>
        <Avatar title="Sora Kim">
          <AvatarFallback>SK</AvatarFallback>
        </Avatar>
        <Avatar title="Diego Costa">
          <AvatarFallback>DC</AvatarFallback>
        </Avatar>
        <Avatar title="Liam Patel">
          <AvatarFallback>LP</AvatarFallback>
        </Avatar>
        <Avatar title="Jonas Berg">
          <AvatarFallback>JS</AvatarFallback>
        </Avatar>
      </AvatarGroup>

      {/* size flows to the avatars and the +N chip together; hover +2 for the names */}
      <AvatarGroup max={4} size="sm">
        <Avatar title="Ana Ruiz">
          <AvatarFallback>AR</AvatarFallback>
        </Avatar>
        <Avatar title="Sora Kim">
          <AvatarFallback>SK</AvatarFallback>
        </Avatar>
        <Avatar title="Diego Costa">
          <AvatarFallback>DC</AvatarFallback>
        </Avatar>
        <Avatar title="Liam Patel">
          <AvatarFallback>LP</AvatarFallback>
        </Avatar>
        <Avatar title="Jonas Berg">
          <AvatarFallback>JB</AvatarFallback>
        </Avatar>
        <Avatar title="Maya Flores">
          <AvatarFallback>MF</AvatarFallback>
        </Avatar>
      </AvatarGroup>
    </div>
  );
}

export function SelectDemo() {
  return (
    <div className="mx-auto w-full max-w-[14rem]">
      <Select defaultValue="month">
        <SelectTrigger>
          <SelectValue placeholder="Select range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="week">Last 7 days</SelectItem>
          <SelectItem value="month">Last 30 days</SelectItem>
          <SelectItem value="quarter">Last 90 days</SelectItem>
          <SelectItem value="year">Last 12 months</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

export function DropdownMenuDemo() {
  return (
    <div className="flex justify-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Open menu</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Users /> Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings /> Settings
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCard /> Billing
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export function ProgressDemo() {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <div className="space-y-1.5">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Completed</span>
          <span className="font-medium">51%</span>
        </div>
        <Progress value={51} />
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Running</span>
          <span className="font-medium">32%</span>
        </div>
        <Progress value={32} indicatorClassName="bg-chart-2" striped />
      </div>
    </div>
  );
}

export function SegmentedControlDemo() {
  return (
    <div className="flex justify-center">
      <SegmentedControl
        defaultValue="month"
        options={[
          { label: "Week", value: "week" },
          { label: "Month", value: "month" },
          { label: "Year", value: "year" },
        ]}
      />
    </div>
  );
}

export function SkeletonDemo() {
  return (
    <div className="mx-auto flex w-full max-w-sm items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export function AnimatedNumberDemo() {
  return (
    <div className="text-center">
      <p className="font-display text-5xl font-semibold tracking-tight">
        $<AnimatedNumber value={24006} />
      </p>
      <p className="mt-1 text-sm text-muted-foreground">Average deal value</p>
    </div>
  );
}

export function TabsDemo() {
  return (
    <div className="mx-auto max-w-md">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="motion">Motion</TabsTrigger>
          <TabsTrigger value="theming">Theming</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="text-sm text-muted-foreground">
            The active pill is one shared element animated between triggers with a
            layoutId.
          </p>
        </TabsContent>
        <TabsContent value="motion">
          <p className="text-sm text-muted-foreground">
            It glides on the spring.snappy token — quick and decisive.
          </p>
        </TabsContent>
        <TabsContent value="theming">
          <p className="text-sm text-muted-foreground">
            Colors come straight from your CSS variables.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export function AccordionDemo() {
  return (
    <div className="mx-auto w-full max-w-md">
      <Accordion type="single" collapsible defaultValue="item-1">
        <AccordionItem value="item-1">
          <AccordionTrigger>Do I install a package?</AccordionTrigger>
          <AccordionContent>
            No. You copy the source into your project and own it outright.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>How is the height animated?</AccordionTrigger>
          <AccordionContent>
            With Motion, not CSS keyframes — one engine for the whole library.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes — it is built on Radix primitives.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function DialogDemo() {
  return (
    <div className="flex justify-center">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Open dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Spring into view</DialogTitle>
            <DialogDescription>
              The overlay fades while the panel scales in on a soft spring.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Confirm</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-3 text-sm">
        <Checkbox defaultChecked /> Email notifications
      </label>
      <label className="flex items-center gap-3 text-sm">
        <Checkbox /> Push notifications
      </label>
      <label className="flex items-center gap-3 text-sm text-muted-foreground">
        <Checkbox disabled /> SMS (disabled)
      </label>
    </div>
  );
}

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="monthly" className="gap-3">
      <label className="flex items-center gap-3 text-sm">
        <RadioGroupItem value="monthly" /> Monthly billing
      </label>
      <label className="flex items-center gap-3 text-sm">
        <RadioGroupItem value="annual" /> Annual billing
      </label>
      <label className="flex items-center gap-3 text-sm">
        <RadioGroupItem value="lifetime" /> Lifetime
      </label>
    </RadioGroup>
  );
}

export function TextareaDemo() {
  return (
    <div className="mx-auto grid w-full max-w-sm gap-2">
      <Label htmlFor="demo-msg">Message</Label>
      <Textarea id="demo-msg" placeholder="Tell us what you think…" rows={4} />
    </div>
  );
}

export function SliderDemo() {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-8">
      <Slider defaultValue={[60]} max={100} step={1} />
      <Slider defaultValue={[25, 75]} max={100} step={1} />
    </div>
  );
}

export function TagDemo() {
  const [tags, setTags] = React.useState([
    "Design",
    "Engineering",
    "Product",
    "Research",
  ]);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Tag variant="brand" dot>
        Active
      </Tag>
      {tags.map((t) => (
        <Tag key={t} onRemove={() => setTags((prev) => prev.filter((x) => x !== t))}>
          {t}
        </Tag>
      ))}
    </div>
  );
}

export function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="outline">Day</Button>
      <Button variant="outline">Week</Button>
      <Button variant="outline">Month</Button>
    </ButtonGroup>
  );
}

export function FeaturedIconDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <FeaturedIcon icon={Spline} variant="brand" />
      <FeaturedIcon icon={ShieldCheck} variant="success" shape="circle" />
      <FeaturedIcon icon={Palette} variant="gray" size="lg" />
      <FeaturedIcon icon={Gem} variant="outline" shape="circle" />
      <FeaturedIcon icon={Sparkles} variant="gradient" size="lg" shape="circle" />
    </div>
  );
}

export function GradientTextDemo() {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h3 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Ship something{" "}
        <GradientText animated>unmistakable</GradientText>
      </h3>
      <p className="max-w-sm text-sm text-muted-foreground">
        The ramp is the theme&apos;s own — recolor <code className="font-mono">--gradient-from</code>{" "}
        and every gradient in the system follows.
      </p>
      <GradientText className="font-mono text-xs uppercase tracking-[0.18em]">
        Static by default
      </GradientText>
    </div>
  );
}

export function GradientBorderDemo() {
  return (
    <div className="grid w-full max-w-lg gap-4 sm:grid-cols-2">
      <GradientBorder animated className="rounded-xl">
        <Card className="border-transparent bg-card/80 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Animated</CardTitle>
            <CardDescription>A sweep travels the hairline.</CardDescription>
          </CardHeader>
        </Card>
      </GradientBorder>

      <GradientBorder tone="neutral" width={1} className="rounded-xl">
        <Card className="border-transparent bg-card/80 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Neutral</CardTitle>
            <CardDescription>A hairline that fades as it falls.</CardDescription>
          </CardHeader>
        </Card>
      </GradientBorder>
    </div>
  );
}


/* ---- Application --------------------------------------------------------------------------- */

export function AlertDemo() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-3">
      <Alert variant="success" title="Payment received" onClose={() => {}}>
        Your subscription is now active.
      </Alert>
      <Alert variant="warning" title="Storage almost full">
        You&apos;ve used 90% of your plan&apos;s storage.
      </Alert>
    </div>
  );
}


export function BreadcrumbsDemo() {
  return (
    <Breadcrumbs
      items={[
        { label: <Home className="size-4" />, href: "#" },
        { label: "Projects", href: "#" },
        { label: "Kineto", href: "#" },
        { label: "Settings" },
      ]}
    />
  );
}

export function PaginationDemo() {
  const [page, setPage] = React.useState(3);
  return <Pagination page={page} total={10} onPageChange={setPage} />;
}

export function ProgressStepsDemo() {
  return (
    <div className="w-full max-w-xl">
      <ProgressSteps
        current={1}
        steps={[
          { title: "Account", description: "Your details" },
          { title: "Workspace", description: "Set up team" },
          { title: "Invite", description: "Add members" },
          { title: "Done", description: "All set" },
        ]}
      />
    </div>
  );
}

export function EmptyStateDemo() {
  return (
    <div className="mx-auto w-full max-w-md">
      <EmptyState
        icon={Inbox}
        title="No messages yet"
        description="When you receive messages, they'll show up here."
        action={
          <Button size="sm">
            <Plus /> New message
          </Button>
        }
      />
    </div>
  );
}

export function SpinnerDemo() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  );
}

export function ToastDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: "Changes saved",
            description: "Your profile was updated.",
            variant: "success",
          })
        }
      >
        Success toast
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: "Heads up",
            description: "Your trial ends in 3 days.",
            variant: "warning",
          })
        }
      >
        Warning toast
      </Button>
      <Toaster />
    </div>
  );
}

export function PageHeaderDemo() {
  return (
    <div className="w-full">
      <PageHeader
        breadcrumb={
          <Breadcrumbs
            items={[{ label: "Dashboard", href: "#" }, { label: "Settings" }]}
          />
        }
        title="Settings"
        description="Manage your account and workspace preferences."
        actions={
          <>
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button size="sm">Save changes</Button>
          </>
        }
      />
    </div>
  );
}

export function ContentDividerDemo() {
  return (
    <div className="mx-auto w-full max-w-sm space-y-4">
      <Button variant="outline" className="w-full">
        Continue with Google
      </Button>
      <ContentDivider>or</ContentDivider>
      <Button className="w-full">Sign in with email</Button>
    </div>
  );
}

/* ---- Overlays & advanced inputs ------------------------------------------------------------ */

export function RatingDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Rating defaultValue={4} size="lg" />
      <Rating value={4} readOnly size="sm" />
    </div>
  );
}

export function VerificationCodeDemo() {
  return (
    <div className="flex justify-center">
      <VerificationCodeInput length={6} />
    </div>
  );
}

export function SocialButtonDemo() {
  return (
    <div className="mx-auto flex w-full max-w-xs flex-col gap-3">
      <SocialButton provider="google" />
      <SocialButton provider="apple" />
      <SocialButton provider="github" />
      <SocialButton provider="x" />
    </div>
  );
}

export function PopoverDemo() {
  return (
    <div className="flex justify-center">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Open popover</Button>
        </PopoverTrigger>
        <PopoverContent>
          <p className="text-sm font-medium text-foreground">Dimensions</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Set the width and height for the layer.
          </p>
        </PopoverContent>
      </Popover>
    </div>
  );
}

const formSchema = z.object({
  username: z.string().min(2, "Username must be at least 2 characters."),
  email: z.string().email("Enter a valid email."),
});

export function FormDemo() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { username: "", email: "" },
  });

  const username = useWatch({ control: form.control, name: "username" });

  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit(() => undefined)}
        className="mx-auto w-full max-w-sm space-y-4"
      >
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="sakti" {...field} />
              </FormControl>
              <FormDescription>This is your public display name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {username && <p className="text-sm text-muted-foreground">Public name: {username}</p>}
        <Button type="submit" className="w-full">
          Save
        </Button>
        {form.formState.isSubmitSuccessful && <p role="status" className="text-sm text-success">Form validated.</p>}
      </form>
    </Form>
  );
}

export function ContextMenuDemo() {
  return (
    <div className="flex justify-center">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-32 w-full max-w-sm items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 text-sm text-muted-foreground">
          Right-click here
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Actions</ContextMenuLabel>
          <ContextMenuSeparator />
          <ContextMenuItem>
            <Users /> Profile
          </ContextMenuItem>
          <ContextMenuItem>
            <Settings /> Settings
          </ContextMenuItem>
          <ContextMenuItem>
            <CreditCard /> Billing
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
}

export function HoverCardDemo() {
  return (
    <div className="flex justify-center">
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button variant="link">@kineto</Button>
        </HoverCardTrigger>
        <HoverCardContent className="w-72">
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>F</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">Kineto</p>
              <p className="text-sm text-muted-foreground">
                Motion-first components with shadcn DNA.
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}

export function MenubarDemo() {
  return (
    <div className="flex justify-center">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New Tab</MenubarItem>
            <MenubarItem>Open…</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Save</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Undo</MenubarItem>
            <MenubarItem>Redo</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Cut</MenubarItem>
            <MenubarItem>Copy</MenubarItem>
            <MenubarItem>Paste</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Zoom In</MenubarItem>
            <MenubarItem>Zoom Out</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}

export function NavigationMenuDemo() {
  return (
    <div className="flex justify-center">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[320px] gap-2 p-3">
                <li>
                  <NavigationMenuLink asChild>
                    <a
                      href="#"
                      className="block select-none rounded-lg p-3 transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:outline-none"
                    >
                      <div className="text-sm font-medium text-foreground">Components</div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Animated primitives ready to copy.
                      </p>
                    </a>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink asChild>
                    <a
                      href="#"
                      className="block select-none rounded-lg p-3 transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:outline-none"
                    >
                      <div className="text-sm font-medium text-foreground">Charts</div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Recharts wrappers with motion.
                      </p>
                    </a>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink className={navigationMenuTriggerStyle()} href="#">
              Docs
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

export function CollapsibleDemo() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <Collapsible className="rounded-xl border border-border bg-card px-4 py-3 shadow-xs">
        <CollapsibleTrigger className="group flex w-full items-center justify-between text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Can I use this with Next.js?
          <ChevronDown className="size-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 text-sm text-muted-foreground">
          Yes — every interactive primitive ships with a `"use client"` boundary so it drops into
          the App Router cleanly.
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export function AspectRatioDemo() {
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl border border-border">
      <AspectRatio ratio={16 / 9}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=520&fit=crop&q=80&auto=format"
          alt="Dashboard preview"
          className="size-full object-cover"
        />
      </AspectRatio>
    </div>
  );
}

export function ResizableDemo() {
  return (
    <div className="mx-auto h-48 w-full max-w-lg overflow-hidden rounded-xl border border-border">
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={40} minSize={20}>
          <div className="flex h-full items-center justify-center bg-muted/40 text-sm text-muted-foreground">
            Sidebar
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={60} minSize={30}>
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Content
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

export function ColorPickerDemo() {
  return (
    <div className="flex justify-center">
      <ColorPicker defaultValue="#f97316" />
    </div>
  );
}

export function FileUploaderDemo() {
  return (
    <div className="mx-auto w-full max-w-md">
      <FileUploader />
    </div>
  );
}

export function TreeViewDemo() {
  return (
    <div className="mx-auto w-full max-w-xs rounded-xl border border-border bg-card p-2">
      <TreeView
        defaultExpanded={["src", "components"]}
        data={[
          {
            id: "src",
            label: "src",
            icon: Folder,
            children: [
              {
                id: "components",
                label: "components",
                icon: Folder,
                children: [
                  { id: "button", label: "button.tsx", icon: FileText },
                  { id: "card", label: "card.tsx", icon: FileText },
                ],
              },
              { id: "lib", label: "lib", icon: Folder, children: [{ id: "cn", label: "cn.ts", icon: FileText }] },
              { id: "index", label: "index.ts", icon: FileText },
            ],
          },
        ]}
      />
    </div>
  );
}

export function DrawerDemo() {
  return (
    <div className="flex justify-center">
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="outline">Open drawer</Button>
        </DrawerTrigger>
        <DrawerContent side="right">
          <DrawerHeader>
            <DrawerTitle>Edit profile</DrawerTitle>
            <DrawerDescription>
              Update your details. Changes are saved instantly.
            </DrawerDescription>
          </DrawerHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label htmlFor="drawer-name">Name</Label>
              <Input id="drawer-name" defaultValue="Esther Howard" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="drawer-bio">Bio</Label>
              <Textarea id="drawer-bio" defaultValue="Design engineer." />
            </div>
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button>Save changes</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

export function CommandDemo() {
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl border border-border shadow-soft">
      <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground">
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>
              <Users /> Search members
            </CommandItem>
            <CommandItem>
              <CreditCard /> Billing <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem>
              <Settings /> Preferences <CommandShortcut>⌘,</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

export function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  return (
    <div className="flex justify-center">
      <div className="rounded-xl border border-border bg-card">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </div>
    </div>
  );
}

export function DatePickerDemo() {
  return (
    <div className="flex justify-center">
      <DatePicker />
    </div>
  );
}

export function CarouselDemo() {
  const slides = [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=520&fit=crop&q=80&auto=format",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=520&fit=crop&q=80&auto=format",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&h=520&fit=crop&q=80&auto=format",
  ];
  return (
    <div className="mx-auto w-full max-w-lg">
      <Carousel className="space-y-4">
        <CarouselContent>
          {slides.map((src, i) => (
            <CarouselItem key={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Slide ${i + 1}`}
                className="aspect-[16/9] w-full rounded-xl border border-border object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-between">
          <CarouselPrevious className="static" />
          <CarouselDots />
          <CarouselNext className="static" />
        </div>
      </Carousel>
    </div>
  );
}

/* ---- Data display -------------------------------------------------------------------------- */

export function StatCardDemo() {
  return (
    <StatGrid columns={3} className="w-full">
      <StatCard icon={Wallet} label="Balance" prefix="$" value={24006} trend={27.4} trendLabel="vs last month" />
      <StatCard
        icon={TrendingUp}
        iconClassName="bg-chart-2/12 text-chart-2"
        label="Spending"
        prefix="$"
        value={8240}
        trend={10}
        trendLabel="vs last month"
      />
      <StatCard
        icon={CreditCard}
        iconClassName="bg-chart-4/15 text-chart-4"
        label="Investing"
        prefix="$"
        value={12480}
        trend={-4.2}
        trendLabel="vs last month"
      />
    </StatGrid>
  );
}

const revenueData = [
  { month: "Jan", Income: 12, Expense: 8 },
  { month: "Feb", Income: 19, Expense: 11 },
  { month: "Mar", Income: 15, Expense: 9 },
  { month: "Apr", Income: 27, Expense: 14 },
  { month: "May", Income: 22, Expense: 12 },
  { month: "Jun", Income: 34, Expense: 19 },
];

export function AreaChartDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-5 shadow-soft">
      <p className="mb-4 text-sm font-medium">Income vs Expense</p>
      <AreaChart
        height={220}
        data={revenueData}
        index="month"
        categories={["Income", "Expense"]}
        colors={["--chart-1", "--chart-2"]}
        valueFormat={(n) => `$${n}k`}
      />
    </div>
  );
}

export function LineChartDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-5 shadow-soft">
      <p className="mb-4 text-sm font-medium">Monthly trend</p>
      <LineChart
        height={220}
        data={revenueData}
        index="month"
        categories={["Income", "Expense"]}
        colors={["--chart-1", "--chart-2"]}
        valueFormat={(n) => `$${n}k`}
      />
    </div>
  );
}

export function BarChartDemo() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-5 shadow-soft">
      <p className="mb-6 text-sm font-medium">Compute activity (hrs)</p>
      <BarChart
        height={200}
        index="day"
        categories={["hours"]}
        highlightIndex={3}
        valueFormat={(n) => `${n} hrs`}
        data={[
          { day: "Mon", hours: 4.6 },
          { day: "Tue", hours: 6.3 },
          { day: "Wed", hours: 4.8 },
          { day: "Thu", hours: 7.8 },
          { day: "Fri", hours: 6.1 },
          { day: "Sat", hours: 4.7 },
          { day: "Sun", hours: 5.2 },
        ]}
      />
    </div>
  );
}

export function DonutChartDemo() {
  return (
    <div className="flex w-full justify-center rounded-xl border border-border bg-card p-6 shadow-soft">
      <DonutChart
        centerValue="$3K"
        centerLabel="Business spend"
        data={[
          { name: "Income", value: 45 },
          { name: "Expand", value: 25 },
          { name: "Booking", value: 30 },
        ]}
      />
    </div>
  );
}

interface DemoDeal {
  id: string;
  name: string;
  status: "Complete" | "In process" | "Pending";
  device: string;
  date: string;
  amount: string;
}

const demoDealsSeed: DemoDeal[] = [
  { id: "1", name: "Arif Billah", status: "Complete", device: "Macbook Pro", date: "Jul 21", amount: "$4,570" },
  { id: "2", name: "Sarah Kim", status: "In process", device: "Mobile", date: "Jul 20", amount: "$2,300" },
  { id: "3", name: "David Chen", status: "Complete", device: "iPad", date: "Jul 19", amount: "$8,120" },
  { id: "4", name: "Liam Patel", status: "Pending", device: "Desktop", date: "Jul 18", amount: "$1,040" },
  { id: "5", name: "Maya Ortiz", status: "Complete", device: "Macbook Air", date: "Jul 17", amount: "$3,210" },
  { id: "6", name: "Noah Brooks", status: "In process", device: "Pixel 8", date: "Jul 16", amount: "$990" },
  { id: "7", name: "Ava Nguyen", status: "Pending", device: "Surface", date: "Jul 15", amount: "$5,400" },
  { id: "8", name: "Ethan Park", status: "Complete", device: "iPhone", date: "Jul 14", amount: "$720" },
  { id: "9", name: "Isla Quinn", status: "In process", device: "iPad Pro", date: "Jul 13", amount: "$1,880" },
  { id: "10", name: "Owen Reed", status: "Complete", device: "ThinkPad", date: "Jul 12", amount: "$6,050" },
  { id: "11", name: "Zoe Santos", status: "Pending", device: "Galaxy Tab", date: "Jul 11", amount: "$430" },
  { id: "12", name: "Leo Turner", status: "Complete", device: "Mac Studio", date: "Jul 10", amount: "$9,200" },
];

const demoStatusVariant = {
  Complete: "success",
  "In process": "warning",
  Pending: "secondary",
} as const;

const demoColumns: DataTableColumn<DemoDeal>[] = [
  {
    key: "name",
    header: "Name",
    filter: true,
    cell: (row) => (
      <div className="flex items-center gap-3">
        <Avatar className="size-8">
          <AvatarFallback className="text-xs">
            {row.name.split(" ").map((p) => p[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <span className="font-medium">{row.name}</span>
      </div>
    ),
  },
  {
    key: "status",
    header: "Status",
    filter: {
      type: "select",
      placeholder: "All statuses",
      options: [
        { label: "Complete", value: "Complete" },
        { label: "In process", value: "In process" },
        { label: "Pending", value: "Pending" },
      ],
    },
    cell: (row) => (
      <Badge variant={demoStatusVariant[row.status]} dot>
        {row.status}
      </Badge>
    ),
  },
  {
    key: "device",
    header: "Device",
    filter: true,
    format: (value) => String(value ?? ""),
  },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    filter: { type: "text", placeholder: "e.g. $800" },
    format: (value) => (
      <span className="font-medium tabular-nums">{String(value ?? "")}</span>
    ),
  },
  {
    key: "date",
    header: "Date",
    align: "right",
    format: (value) => (
      <span className="text-muted-foreground">{String(value ?? "")}</span>
    ),
  },
];

export function DataTableDemo() {
  const [rows, setRows] = React.useState(demoDealsSeed);

  return (
    <DataTable
      columns={demoColumns}
      data={rows}
      getRowId={(row) => row.id}
      className="w-full"
      enableRowSelection
      enableColumnOrdering
      enableColumnPinning
      enableGlobalFilter
      enableRowOrdering
      onRowOrderChange={setRows}
      pagination={{ pageSize: 5, pageSizeOptions: [5, 10] }}
      globalFilterPlaceholder="Search deals…"
    />
  );
}

export function LogoCloudDemo() {
  return (
    <LogoCloud
      title="Trusted by teams building in public"
      logos={[
        { name: "Acme", icon: Hexagon },
        { name: "Spline", icon: Spline },
        { name: "Gem", icon: Gem },
        { name: "Shield", icon: ShieldCheck },
        { name: "Palette", icon: Palette },
        { name: "Activity", icon: Activity },
      ]}
    />
  );
}

export function SidebarDemo() {
  return (
    <div className="h-[28rem] w-full max-w-xs overflow-hidden rounded-xl border border-border shadow-soft">
      <Sidebar
        brand={
          <div className="flex items-center gap-2 px-1 py-1.5 text-sm font-semibold">
            <LayoutGrid className="size-4 text-brand" />
            Kineto
          </div>
        }
        footer={
          <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground">
            <Avatar className="size-6">
              <AvatarFallback className="text-[10px]">SK</AvatarFallback>
            </Avatar>
            Sakti K.
          </div>
        }
        defaultActiveValue="overview"
        sections={[
          {
            title: "Workspace",
            items: [
              { label: "Overview", icon: Home, value: "overview" },
              { label: "Inbox", icon: Inbox, value: "inbox", badge: "3" },
              { label: "Team", icon: Users, value: "team" },
            ],
          },
          {
            title: "Account",
            items: [
              { label: "Billing", icon: CreditCard, value: "billing" },
              { label: "Settings", icon: Settings, value: "settings" },
            ],
          },
        ]}
      />
    </div>
  );
}

export function DashboardShowcaseDemo() {
  return <DashboardShowcase className="w-full" />;
}

export function ChartTooltipDemo() {
  return (
    <div className="relative flex h-40 w-full items-center justify-center rounded-xl border border-border bg-muted/30">
      <ChartTooltip
        active
        label="April"
        payload={[
          { name: "Income", value: 27, color: "hsl(var(--chart-1))" },
          { name: "Expense", value: 14, color: "hsl(var(--chart-2))" },
        ]}
        valueFormat={(n) => `$${n}k`}
      />
    </div>
  );
}

export function TypographyDemo() {
  return (
    <div className="grid gap-2">
      <Title as="h3" size="lg">Project settings</Title>
      <Text tone="muted">Manage your project name and public URL.</Text>
    </div>
  );
}

export function FieldDemo() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Account details</FieldLegend>
      <FieldGroup>
        <Field
          label="Work email"
          description="Use the address associated with your workspace."
          error="Enter a valid email address."
        >
          <Input type="email" defaultValue="sam@" />
        </Field>
        <Field label="Display name">
          <Input autoComplete="name" />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}

export function InputGroupDemo() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <Field label="Project URL">
        <InputGroup startAdornment="https://" endAdornment=".example.com" placeholder="my-project" />
      </Field>
      <Field label="Project notes">
        <InputGroupTextarea footer="Visible to your workspace" placeholder="Add a note" />
      </Field>
    </FieldGroup>
  );
}

export function ToggleDemo() {
  return <Toggle variant="outline" aria-label="Pin results">Pin results</Toggle>;
}

export function ToggleGroupDemo() {
  return (
    <ToggleGroup type="multiple" defaultValue={["grid"]} aria-label="Visible layouts">
      <ToggleGroupItem value="grid" variant="outline">Grid</ToggleGroupItem>
      <ToggleGroupItem value="list" variant="outline">List</ToggleGroupItem>
      <ToggleGroupItem value="table" variant="outline">Table</ToggleGroupItem>
    </ToggleGroup>
  );
}

const frameworkOptions = [
  { value: "react", label: "React", keywords: ["jsx"] },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "Solid", disabled: true },
];

export function ComboboxDemo() {
  const [framework, setFramework] = React.useState<string | null>(null);
  const [integrations, setIntegrations] = React.useState<string[]>(["react"]);

  return (
    <div className="grid w-full max-w-sm gap-5">
      <Field label="Framework">
        <Combobox options={frameworkOptions} value={framework} onValueChange={setFramework} />
      </Field>
      <Field label="Integrations">
        <MultiCombobox
          options={frameworkOptions}
          value={integrations}
          onValueChange={setIntegrations}
          placeholder="Select integrations"
        />
      </Field>
    </div>
  );
}

export function AlertDialogDemo() {
  const [archived, setArchived] = React.useState(false);

  return (
    <div className="grid justify-items-center gap-3">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Archive project</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive this project?</AlertDialogTitle>
            <AlertDialogDescription>
              The project will be removed from your active workspace. You can restore it later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => setArchived(true)}>
              Archive
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {archived && <p role="status" className="text-sm text-muted-foreground">Project archived.</p>}
    </div>
  );
}

export function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit project</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Project settings</SheetTitle>
          <SheetDescription>Update the name and notes for this project.</SheetDescription>
        </SheetHeader>
        <SheetBody className="grid content-start gap-4">
          <Field label="Name">
            <Input defaultValue="Website redesign" />
          </Field>
          <Field label="Notes">
            <Textarea placeholder="Add a note" />
          </Field>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild><Button variant="outline">Done</Button></SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function ToolbarDemo() {
  return (
    <Toolbar aria-label="Display options">
      <ToolbarToggleGroup type="multiple" aria-label="Formatting">
        <ToolbarToggleItem value="bold">Bold</ToolbarToggleItem>
        <ToolbarToggleItem value="italic">Italic</ToolbarToggleItem>
      </ToolbarToggleGroup>
      <ToolbarSeparator />
      <ToolbarLink href="/docs/toggle-group">Toggle group docs</ToolbarLink>
    </Toolbar>
  );
}

const projectRecords = [
  { id: "website", name: "Website redesign", owner: "Maya" },
  { id: "billing", name: "Billing migration", owner: "Jonas" },
  { id: "reporting", name: "Reporting dashboard", owner: "Sam" },
];

export function TableDemo() {
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState("");
  const [archivedIds, setArchivedIds] = React.useState<string[]>([]);
  const doneRef = React.useRef<HTMLButtonElement>(null);
  const search = query.trim().toLowerCase();
  const visibleProjects = projectRecords.filter(({ name, owner }) =>
    `${name} ${owner}`.toLowerCase().includes(search),
  );
  if (sort === "name") {
    visibleProjects.sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="grid w-full max-w-2xl gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          aria-label="Search projects"
          className="max-w-xs"
          type="search"
          placeholder="Search projects"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Toolbar aria-label="Project table actions">
          <ToolbarButton onClick={() => setQuery("")}>Clear search</ToolbarButton>
          <ToolbarSeparator />
          <ToolbarToggleGroup type="single" value={sort} onValueChange={setSort} aria-label="Sort projects">
            <ToolbarToggleItem value="name">Sort by name</ToolbarToggleItem>
          </ToolbarToggleGroup>
        </Toolbar>
      </div>
      <TableScroll className="rounded-xl border border-border">
        <Table>
          <TableCaption className="sr-only">Workspace projects</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col" aria-sort={sort === "name" ? "ascending" : undefined}>Name</TableHead>
              <TableHead scope="col">Owner</TableHead>
              <TableHead scope="col">Status</TableHead>
              <TableHead scope="col">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibleProjects.map(({ id, name, owner }) => {
              const archived = archivedIds.includes(id);
              return (
                <TableRow key={id}>
                  <TableHead scope="row" className="text-foreground">{name}</TableHead>
                  <TableCell>{owner}</TableCell>
                  <TableCell>{archived ? "Archived" : "Active"}</TableCell>
                  <TableCell>
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="ghost" size="sm" aria-label={`Open ${name}`}>Open</Button>
                      </SheetTrigger>
                      <SheetContent>
                        <SheetHeader>
                          <SheetTitle>{name}</SheetTitle>
                          <SheetDescription>Project owned by {owner}.</SheetDescription>
                        </SheetHeader>
                        <SheetBody>
                          <p role="status" className="text-sm">Status: {archived ? "Archived" : "Active"}</p>
                        </SheetBody>
                        <SheetFooter>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="destructive" disabled={archived}>Archive project</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent
                              onCloseAutoFocus={(event) => {
                                if (archived && doneRef.current) {
                                  event.preventDefault();
                                  doneRef.current.focus();
                                }
                              }}
                            >
                              <AlertDialogHeader>
                                <AlertDialogTitle>Archive {name}?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  The project’s status will change to Archived.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  variant="destructive"
                                  onClick={() => setArchivedIds((current) => [...current, id])}
                                >
                                  Archive
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                          <SheetClose asChild><Button ref={doneRef} variant="outline">Done</Button></SheetClose>
                        </SheetFooter>
                      </SheetContent>
                    </Sheet>
                  </TableCell>
                </TableRow>
              );
            })}
            {visibleProjects.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground">
                  No projects match your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableScroll>
    </div>
  );
}

export function FileTypeDemo() {
  const files = ["Project brief.pdf", "Revenue.xlsx", "Homepage.webp", "Archive.zip", "Dockerfile"];
  return (
    <ul className="grid w-full max-w-sm divide-y divide-border">
      {files.map((file) => (
        <li key={file} className="flex items-center gap-3 py-2">
          <FileType type={getFileType(file)} aria-hidden />
          <span className="min-w-0 truncate text-sm">{file}</span>
        </li>
      ))}
    </ul>
  );
}
