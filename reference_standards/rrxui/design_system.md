# RRDS — Regal Rexnord Design System (Agentic IDE Guide)

> **Version:** 1.0.0 · **Status:** Production Ready · **Last Updated:** March 2026
> **Purpose:** This file is the single source of truth for any AI/agentic IDE to generate correct, consistent UI for the Regal Rexnord Design System. Every token, component API, import path, and usage rule is documented here.

---

## Table of Contents

1. [Quick Reference](#quick-reference)
2. [Tech Stack & Imports](#tech-stack--imports)
3. [Design Tokens](#design-tokens)
4. [Responsive Breakpoints](#responsive-breakpoints)
5. [Typography](#typography)
6. [Spacing & Layout](#spacing--layout)
7. [Shadows & Elevation](#shadows--elevation)
8. [Border Radius](#border-radius)
9. [Motion & Animation](#motion--animation)
10. [Color System](#color-system)
11. [Component APIs](#component-apis)
12. [Patterns & Layouts](#patterns--layouts)
13. [Governance & Rules](#governance--rules)
14. [Dark Mode](#dark-mode)
15. [Accessibility](#accessibility)
16. [Naming Conventions](#naming-conventions)
17. [File Structure](#file-structure)

---

## Quick Reference

```
Import base:     @/components/ui/{component}
Utility:         import { cn } from "@/lib/utils"
Icons:           import { IconName } from "lucide-react"
Router:          import { Link, useNavigate } from "react-router-dom"
Theme:           import { useTheme } from "next-themes"

Color format:    HSL via CSS custom properties — NEVER use raw hex/rgb
Spacing grid:    8px base
Border radius:   --radius: 0.375rem (6px)
Font:            Inter, Segoe UI, Roboto, sans-serif
Dark mode:       class-based via next-themes
```

---

## Tech Stack & Imports

| Layer        | Technology                              | Import Pattern                          |
| ------------ | --------------------------------------- | --------------------------------------- |
| Framework    | React 18 + TypeScript                   | `import React from "react"`            |
| Styling      | Tailwind CSS 3.4 + CSS custom properties | Use `className` with Tailwind utilities |
| Components   | shadcn/ui (Radix primitives)            | `import { X } from "@/components/ui/x"` |
| Build        | Vite 5                                  | Path alias: `@/` → `src/`              |
| Theming      | next-themes                             | `import { useTheme } from "next-themes"` |
| Icons        | Lucide React                            | `import { Icon } from "lucide-react"`  |
| Routing      | React Router v6                         | `import { Link } from "react-router-dom"` |
| State        | TanStack React Query                    | `import { useQuery } from "@tanstack/react-query"` |
| Forms        | React Hook Form + Zod                   | `import { useForm } from "react-hook-form"` |
| Utility      | class-variance-authority                | `import { cva } from "class-variance-authority"` |
| cn helper    | clsx + tailwind-merge                   | `import { cn } from "@/lib/utils"`     |

### The `cn()` Utility

Always use `cn()` to merge classNames. It handles Tailwind class conflicts correctly:

```tsx
import { cn } from "@/lib/utils";

<div className={cn("bg-card p-4", isActive && "bg-primary", className)} />
```

---

## Design Tokens

All visual decisions are CSS custom properties (HSL format) defined in `src/index.css`. **Never use raw color values** — always reference semantic tokens via Tailwind utilities.

### Color Tokens — Light Mode (`:root`)

| Token                    | HSL Value           | Hex Approx. | Tailwind Class              | Usage                    |
| ------------------------ | ------------------- | ------------ | --------------------------- | ------------------------ |
| `--background`           | `210 20% 98%`       | `#F5F7FA`    | `bg-background`             | Page background          |
| `--foreground`           | `215 28% 17%`       | `#1F2937`    | `text-foreground`           | Default text             |
| `--primary`              | `213 100% 21%`      | `#002F6C`    | `bg-primary text-primary`   | Navy — primary actions   |
| `--primary-foreground`   | `0 0% 100%`         | `#FFFFFF`    | `text-primary-foreground`   | Text on primary          |
| `--secondary`            | `210 100% 36%`      | `#005EB8`    | `bg-secondary`              | Blue — secondary actions |
| `--secondary-foreground` | `0 0% 100%`         | `#FFFFFF`    | `text-secondary-foreground` | Text on secondary        |
| `--muted`                | `210 56% 94%`        | `#E6F0FA`    | `bg-muted`                  | Light blue backgrounds   |
| `--muted-foreground`     | `215 14% 45%`        | —            | `text-muted-foreground`     | Subdued text             |
| `--accent`               | `210 56% 94%`        | `#E6F0FA`    | `bg-accent`                 | Accent backgrounds       |
| `--accent-foreground`    | `213 100% 21%`      | `#002F6C`    | `text-accent-foreground`    | Text on accent           |
| `--destructive`          | `0 72% 51%`          | `#DC2626`    | `bg-destructive`            | Error / danger           |
| `--success`              | `88 72% 43%`         | `#78BE20`    | `bg-success`                | Success states           |
| `--warning`              | `38 92% 50%`         | `#F59E0B`    | `bg-warning`                | Warning states           |
| `--card`                 | `0 0% 100%`          | `#FFFFFF`    | `bg-card`                   | Card surfaces            |
| `--card-foreground`      | `215 28% 17%`       | `#1F2937`    | `text-card-foreground`      | Text on cards            |
| `--popover`              | `0 0% 100%`          | `#FFFFFF`    | `bg-popover`                | Popover surfaces         |
| `--border`               | `214 20% 90%`        | —            | `border-border`             | Borders                  |
| `--input`                | `214 20% 90%`        | —            | `border-input`              | Input borders            |
| `--ring`                 | `210 100% 36%`       | `#005EB8`    | `ring-ring`                 | Focus rings              |

### Color Tokens — Dark Mode (`.dark`)

| Token          | Dark Value          | Notes                       |
| -------------- | ------------------- | --------------------------- |
| `--background` | `215 28% 10%`       | Deep navy-gray background   |
| `--foreground` | `210 20% 92%`       | Light text                  |
| `--primary`    | `210 100% 60%`      | Lighter blue for contrast   |
| `--card`       | `215 28% 14%`       | Elevated dark surface       |
| `--border`     | `215 20% 22%`       | Subtle dark borders         |
| `--muted`      | `215 20% 20%`       | Dark muted backgrounds      |

### Custom Brand Tokens

| Token              | Tailwind Class       | Light                | Dark                 |
| ------------------ | -------------------- | -------------------- | -------------------- |
| `--navy`           | `text-navy bg-navy`  | `213 100% 21%`       | `210 100% 60%`       |
| `--blue`           | `text-blue bg-blue`  | `210 100% 36%`       | `210 80% 55%`        |
| `--light-blue`     | `bg-light-blue`      | `210 56% 94%`        | `210 30% 20%`        |
| `--green`          | `text-green bg-green`| `88 72% 43%`         | `88 60% 50%`         |
| `--surface`        | `bg-surface`         | `0 0% 100%`          | `215 28% 14%`        |
| `--surface-raised` | `bg-surface-raised`  | `210 20% 98%`        | `215 25% 16%`        |

### Sidebar Tokens

| Token                         | Light              | Dark               |
| ----------------------------- | ------------------ | ------------------ |
| `--sidebar-background`        | `213 100% 21%`     | `215 28% 8%`       |
| `--sidebar-foreground`        | `210 40% 90%`      | `210 15% 75%`      |
| `--sidebar-primary`           | `0 0% 100%`        | `210 100% 60%`     |
| `--sidebar-accent`            | `213 80% 28%`      | `215 25% 16%`      |
| `--sidebar-border`            | `213 60% 30%`      | `215 20% 18%`      |

---

## Responsive Breakpoints

| Breakpoint | Min Width | Tailwind Prefix | Columns | Usage                    |
| ---------- | --------- | --------------- | ------- | ------------------------ |
| Default    | 0px       | (none)          | 4       | Mobile first             |
| `sm`       | 640px     | `sm:`           | 4       | Large phones             |
| `md`       | 768px     | `md:`           | 8       | Tablets                  |
| `lg`       | 1024px    | `lg:`           | 12      | Small desktops           |
| `xl`       | 1280px    | `xl:`           | 12      | Desktops                 |
| `2xl`      | 1400px    | `2xl:`          | 12      | Large screens (container max) |

### Container

```tsx
// Max container width: 1400px, centered, 2rem padding
<div className="container">...</div>
```

Config in `tailwind.config.ts`:
```ts
container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } }
```

### Responsive Patterns

```tsx
// Stack on mobile, side-by-side on desktop
<div className="flex flex-col md:flex-row gap-4">...</div>

// Grid: 1 col mobile → 2 cols tablet → 3 cols desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">...</div>

// Hide on mobile, show on desktop
<div className="hidden lg:block">...</div>
```

---

## Typography

**Font Family:** `Inter`, `Segoe UI`, `Roboto`, `sans-serif`

| Scale   | Size  | Tailwind      | Line Height | Usage              |
| ------- | ----- | ------------- | ----------- | ------------------ |
| `xs`    | 12px  | `text-xs`     | 16px        | Captions, labels   |
| `sm`    | 14px  | `text-sm`     | 20px        | Secondary text     |
| `base`  | 16px  | `text-base`   | 24px        | Body text          |
| `lg`    | 18px  | `text-lg`     | 28px        | Large body         |
| `xl`    | 20px  | `text-xl`     | 28px        | Section headers    |
| `2xl`   | 24px  | `text-2xl`    | 32px        | Card titles        |
| `3xl`   | 30px  | `text-3xl`    | 36px        | Page titles        |
| `4xl`   | 36px  | `text-4xl`    | 40px        | Hero headings      |

| Weight     | Value | Tailwind          | Usage              |
| ---------- | ----- | ----------------- | ------------------ |
| Light      | 300   | `font-light`      | Decorative only    |
| Regular    | 400   | `font-normal`     | Body text          |
| Medium     | 500   | `font-medium`     | Labels, nav items  |
| Semibold   | 600   | `font-semibold`   | Headings (default) |
| Bold       | 700   | `font-bold`       | Page titles        |
| Extrabold  | 800   | `font-extrabold`  | Hero emphasis      |

### Heading Patterns

```tsx
<h1 className="text-3xl font-bold mb-2">Page Title</h1>
<p className="text-muted-foreground text-base mb-8">Subtitle text</p>

// Or use utility classes:
<h1 className="rrds-page-title">Page Title</h1>
<p className="rrds-page-subtitle">Subtitle text</p>
```

### Rules
- All headings: `font-semibold tracking-tight text-foreground` (set globally in `index.css`)
- Body: `antialiased` (set on `body`)
- Max prose width: ~65ch (`max-w-prose`)

---

## Spacing & Layout

**Base unit:** 8px grid

| Name  | Value  | Tailwind | Usage                    |
| ----- | ------ | -------- | ------------------------ |
| 4xs   | 2px    | `0.5`    | Hairline gaps            |
| 3xs   | 4px    | `1`      | Tight inline spacing     |
| 2xs   | 8px    | `2`      | Icon-to-text gaps        |
| xs    | 12px   | `3`      | Compact component padding |
| sm    | 16px   | `4`      | Default component padding |
| md    | 24px   | `6`      | Card padding, section gaps |
| lg    | 32px   | `8`      | Section padding          |
| xl    | 48px   | `12`     | Large section margins    |
| 2xl   | 64px   | `16`     | Page-level spacing       |
| 3xl   | 96px   | `24`     | Hero spacing             |

### Common Layout Patterns

```tsx
// Page section
<section className="py-8 px-6">...</section>  // or className="rrds-section"

// Card
<div className="bg-card rounded-lg border p-6 shadow-sm">...</div>  // or className="rrds-card"

// Flex row with gap
<div className="flex items-center gap-4">...</div>

// Grid layout
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">...</div>
```

---

## Shadows & Elevation

| Level   | Name     | Value                            | Tailwind      | Usage              |
| ------- | -------- | -------------------------------- | ------------- | ------------------ |
| 0       | Ground   | none                             | `shadow-none` | Flat elements      |
| 1       | Small    | `0 1px 2px rgba(0,0,0,0.05)`    | `shadow-sm`   | Cards, inputs      |
| 2       | Medium   | `0 4px 6px rgba(0,0,0,0.07)`    | `shadow-md`   | Dropdowns, popovers |
| 3       | Large    | `0 10px 15px rgba(0,0,0,0.1)`   | `shadow-lg`   | Modals, dialogs    |
| 4       | XL       | `0 20px 25px rgba(0,0,0,0.1)`   | `shadow-xl`   | Floating panels    |
| 5       | Supreme  | `0 25px 50px rgba(0,0,0,0.25)`  | `shadow-2xl`  | Full-screen overlays |

---

## Border Radius

| Name    | CSS Value                     | Tailwind         | Usage              |
| ------- | ----------------------------- | ---------------- | ------------------ |
| None    | 0px                           | `rounded-none`   | Tables, dividers   |
| Small   | `calc(var(--radius) - 4px)` ≈ 2px | `rounded-sm` | Tags, badges       |
| Default | `calc(var(--radius) - 2px)` ≈ 4px | `rounded-md` | Inputs, buttons    |
| Large   | `var(--radius)` = 6px         | `rounded-lg`     | Cards, dialogs     |
| Full    | 9999px                        | `rounded-full`   | Avatars, pills     |

**Concentric radius rule:** outer = inner + padding. Always.

---

## Motion & Animation

| Name             | Duration | Easing   | Tailwind Class          | Description              |
| ---------------- | -------- | -------- | ----------------------- | ------------------------ |
| `fade-in`        | 0.4s     | ease-out | `animate-fade-in`       | Fade + slide up 8px      |
| `scale-in`       | 0.3s     | ease-out | `animate-scale-in`      | Fade + scale from 0.9    |
| `slide-in`       | 0.3s     | ease-out | `animate-slide-in`      | Fade + slide left 16px   |
| `accordion-down` | 0.2s     | ease-out | `animate-accordion-down`| Expand to content height |
| `accordion-up`   | 0.2s     | ease-out | `animate-accordion-up`  | Collapse to 0            |

### Motion Rules
- Only animate `transform` and `opacity` — never layout properties
- Respect `prefers-reduced-motion` via `motion-reduce:` prefix
- Interactive feedback: 100–150ms
- State transitions: 200–300ms
- Layout shifts: 300–500ms
- Entrance sequences: 800–1500ms
- `:active` scale: `active:scale-[0.97]` on all buttons

---

## Component APIs

### Button

**Import:** `import { Button } from "@/components/ui/button"`

| Prop      | Type                                                              | Default     |
| --------- | ----------------------------------------------------------------- | ----------- |
| `variant` | `"default" \| "destructive" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"default"` |
| `size`    | `"default" \| "sm" \| "lg" \| "icon"`                            | `"default"` |
| `asChild` | `boolean`                                                         | `false`     |
| `disabled`| `boolean`                                                         | `false`     |

```tsx
import { Button } from "@/components/ui/button";

// Primary (navy)
<Button>Save Changes</Button>

// Secondary (blue)
<Button variant="secondary">Export</Button>

// Outline
<Button variant="outline">Cancel</Button>

// Ghost
<Button variant="ghost">Settings</Button>

// Destructive
<Button variant="destructive">Delete</Button>

// Link
<Button variant="link">Learn more</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>

// Icon button
<Button size="icon" variant="outline"><Search className="h-4 w-4" /></Button>

// As link
<Button asChild><Link to="/settings">Settings</Link></Button>

// Disabled
<Button disabled>Processing...</Button>
```

**Do:** Use `default` for primary actions, `secondary` for secondary, `outline` for tertiary, `ghost` for toolbar actions.
**Don't:** Multiple primary buttons in one view. Use `destructive` only for irreversible actions.

---

### Input

**Import:** `import { Input } from "@/components/ui/input"`

| Prop          | Type     | Default |
| ------------- | -------- | ------- |
| `type`        | `string` | `"text"` |
| `placeholder` | `string` | —       |
| `disabled`    | `boolean`| `false` |
| `className`   | `string` | —       |

```tsx
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="name@company.com" />
</div>
```

---

### Label

**Import:** `import { Label } from "@/components/ui/label"`

```tsx
<Label htmlFor="name">Full Name</Label>
```

---

### Textarea

**Import:** `import { Textarea } from "@/components/ui/textarea"`

```tsx
import { Textarea } from "@/components/ui/textarea";

<Textarea placeholder="Enter description..." rows={4} />
```

---

### Select

**Import:** `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"`

```tsx
<Select>
  <SelectTrigger className="w-[200px]">
    <SelectValue placeholder="Select role" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="admin">Admin</SelectItem>
    <SelectItem value="editor">Editor</SelectItem>
    <SelectItem value="viewer">Viewer</SelectItem>
  </SelectContent>
</Select>
```

---

### Checkbox

**Import:** `import { Checkbox } from "@/components/ui/checkbox"`

```tsx
import { Checkbox } from "@/components/ui/checkbox";

<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms</Label>
</div>
```

---

### Radio Group

**Import:** `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"`

```tsx
<RadioGroup defaultValue="option-1">
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="option-1" id="r1" />
    <Label htmlFor="r1">Option 1</Label>
  </div>
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="option-2" id="r2" />
    <Label htmlFor="r2">Option 2</Label>
  </div>
</RadioGroup>
```

---

### Switch

**Import:** `import { Switch } from "@/components/ui/switch"`

```tsx
<div className="flex items-center space-x-2">
  <Switch id="notifications" />
  <Label htmlFor="notifications">Enable notifications</Label>
</div>
```

---

### Slider

**Import:** `import { Slider } from "@/components/ui/slider"`

```tsx
<Slider defaultValue={[50]} max={100} step={1} className="w-[300px]" />
```

---

### Badge

**Import:** `import { Badge } from "@/components/ui/badge"`

| Prop      | Type                                                    | Default     |
| --------- | ------------------------------------------------------- | ----------- |
| `variant` | `"default" \| "secondary" \| "destructive" \| "outline"` | `"default"` |

```tsx
<Badge>Active</Badge>
<Badge variant="secondary">Pending</Badge>
<Badge variant="destructive">Failed</Badge>
<Badge variant="outline">Draft</Badge>
```

---

### Card

**Import:** `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"`

```tsx
<Card>
  <CardHeader>
    <CardTitle>Equipment Status</CardTitle>
    <CardDescription>Last checked 2 hours ago</CardDescription>
  </CardHeader>
  <CardContent>
    <p>All systems operational.</p>
  </CardContent>
  <CardFooter>
    <Button>View Details</Button>
  </CardFooter>
</Card>
```

---

### Table

**Import:** `import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from "@/components/ui/table"`

```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">Motor Assembly</TableCell>
      <TableCell><Badge>Active</Badge></TableCell>
      <TableCell className="text-right">$2,847.00</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

### Avatar

**Import:** `import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"`

```tsx
<Avatar>
  <AvatarImage src="/avatar.jpg" alt="Sarah Chen" />
  <AvatarFallback>SC</AvatarFallback>
</Avatar>
```

---

### Tabs

**Import:** `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"`

```tsx
<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="analytics">Analytics</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Overview content...</TabsContent>
  <TabsContent value="analytics">Analytics content...</TabsContent>
  <TabsContent value="settings">Settings content...</TabsContent>
</Tabs>
```

---

### Accordion

**Import:** `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"`

```tsx
<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
  </AccordionItem>
</Accordion>
```

---

### Dialog (Modal)

**Import:** `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"`

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Edit Profile</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Profile</DialogTitle>
      <DialogDescription>Make changes to your profile here.</DialogDescription>
    </DialogHeader>
    <div className="space-y-4 py-4">
      <Input placeholder="Name" />
    </div>
    <DialogFooter>
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

---

### Sheet (Side Panel / Drawer)

**Import:** `import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet"`

| Prop   | Type                                      | Default   |
| ------ | ----------------------------------------- | --------- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"right"` |

```tsx
<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Open Panel</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Details</SheetTitle>
      <SheetDescription>View item details.</SheetDescription>
    </SheetHeader>
    {/* Content */}
  </SheetContent>
</Sheet>
```

---

### Alert

**Import:** `import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"`

| Prop      | Type                              | Default     |
| --------- | --------------------------------- | ----------- |
| `variant` | `"default" \| "destructive"`      | `"default"` |

```tsx
import { AlertCircle } from "lucide-react";

<Alert variant="destructive">
  <AlertCircle className="h-4 w-4" />
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Session expired. Please log in again.</AlertDescription>
</Alert>
```

---

### Toast (via Sonner)

**Import:** `import { toast } from "sonner"`

```tsx
// Success
toast.success("Changes saved successfully");

// Error
toast.error("Failed to save changes");

// With description
toast("Event scheduled", { description: "Friday, March 20 at 3:00 PM" });
```

---

### Progress

**Import:** `import { Progress } from "@/components/ui/progress"`

```tsx
<Progress value={66} className="w-full" />
```

---

### Skeleton

**Import:** `import { Skeleton } from "@/components/ui/skeleton"`

```tsx
// Loading card
<div className="space-y-3">
  <Skeleton className="h-[200px] w-full rounded-lg" />
  <Skeleton className="h-4 w-3/4" />
  <Skeleton className="h-4 w-1/2" />
</div>
```

---

### Tooltip

**Import:** `import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"`

```tsx
// TooltipProvider is already in App.tsx — no need to wrap again
<Tooltip>
  <TooltipTrigger asChild>
    <Button size="icon" variant="ghost"><Info className="h-4 w-4" /></Button>
  </TooltipTrigger>
  <TooltipContent>
    <p>More information</p>
  </TooltipContent>
</Tooltip>
```

---

### Popover

**Import:** `import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"`

```tsx
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open</Button>
  </PopoverTrigger>
  <PopoverContent className="w-80">
    <div className="space-y-2">
      <h4 className="font-medium">Popover Title</h4>
      <p className="text-sm text-muted-foreground">Content here.</p>
    </div>
  </PopoverContent>
</Popover>
```

---

### Dropdown Menu

**Import:** `import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"`

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem>Duplicate</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

---

### Context Menu

**Import:** `import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"`

```tsx
<ContextMenu>
  <ContextMenuTrigger className="w-full h-32 border border-dashed rounded-lg flex items-center justify-center">
    Right-click here
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Copy</ContextMenuItem>
    <ContextMenuItem>Paste</ContextMenuItem>
    <ContextMenuItem>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

---

### Breadcrumb

**Import:** `import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"`

```tsx
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Current Page</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

---

### Pagination

**Import:** `import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis } from "@/components/ui/pagination"`

```tsx
<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>
```

---

### Scroll Area

**Import:** `import { ScrollArea } from "@/components/ui/scroll-area"`

```tsx
<ScrollArea className="h-[300px] w-full rounded-md border p-4">
  {/* Long content */}
</ScrollArea>
```

---

### Separator

**Import:** `import { Separator } from "@/components/ui/separator"`

```tsx
<Separator />                    // Horizontal
<Separator orientation="vertical" className="h-6" />  // Vertical
```

---

### Calendar / Date Picker

**Import:** `import { Calendar } from "@/components/ui/calendar"`

```tsx
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

const [date, setDate] = useState<Date>();

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline" className="w-[240px] justify-start text-left font-normal">
      <CalendarIcon className="mr-2 h-4 w-4" />
      {date ? format(date, "PPP") : "Pick a date"}
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-auto p-0">
    <Calendar mode="single" selected={date} onSelect={setDate} />
  </PopoverContent>
</Popover>
```

---

### Command Palette

**Import:** `import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command"`

```tsx
<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem>New Document</CommandItem>
      <CommandItem>Search</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

---

### Resizable Panels

**Import:** `import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable"`

```tsx
<ResizablePanelGroup direction="horizontal" className="min-h-[300px] rounded-lg border">
  <ResizablePanel defaultSize={30} minSize={20}>
    <div className="p-4">Left panel</div>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={70}>
    <div className="p-4">Right panel</div>
  </ResizablePanel>
</ResizablePanelGroup>
```

---

### Form (React Hook Form + Zod)

**Import:** `import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from "@/components/ui/form"`

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
});

const form = useForm<z.infer<typeof schema>>({
  resolver: zodResolver(schema),
  defaultValues: { name: "", email: "" },
});

<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
    <FormField control={form.control} name="name" render={({ field }) => (
      <FormItem>
        <FormLabel>Name</FormLabel>
        <FormControl><Input {...field} /></FormControl>
        <FormDescription>Your full name.</FormDescription>
        <FormMessage />
      </FormItem>
    )} />
    <Button type="submit">Submit</Button>
  </form>
</Form>
```

---

## Utility CSS Classes

Reusable component classes defined in `src/index.css`:

| Class              | Applies                                        | Usage              |
| ------------------ | ---------------------------------------------- | ------------------ |
| `.rrds-section`    | `py-8 px-6`                                    | Page sections      |
| `.rrds-page-title` | `text-3xl font-bold mb-2`                      | Page headings      |
| `.rrds-page-subtitle` | `text-muted-foreground text-base mb-8`      | Subtitles          |
| `.rrds-card`       | `bg-card rounded-lg border p-6 shadow-sm`      | Card containers    |
| `.rrds-swatch`     | `w-full h-20 rounded-lg border shadow-sm`      | Color swatches     |
| `.rrds-code`       | `bg-muted text-sm font-mono px-3 py-2 rounded-md border` | Code blocks |
| `.rrds-do`         | `border-l-4 border-l-success bg-card p-4 rounded-r-md` | Do examples  |
| `.rrds-dont`       | `border-l-4 border-l-destructive bg-card p-4 rounded-r-md` | Don't examples |

---

## Patterns & Layouts

### Page Header Pattern

```tsx
<div className="flex items-center justify-between mb-8">
  <div>
    <h1 className="rrds-page-title">Page Title</h1>
    <p className="rrds-page-subtitle">Description of the page</p>
  </div>
  <div className="flex gap-2">
    <Button variant="outline">Export</Button>
    <Button>Add New</Button>
  </div>
</div>
```

### Dashboard KPI Card

```tsx
<Card>
  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
    <DollarSign className="h-4 w-4 text-muted-foreground" />
  </CardHeader>
  <CardContent>
    <div className="text-2xl font-bold">$45,231.89</div>
    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
  </CardContent>
</Card>
```

### Filter Bar Pattern

```tsx
<div className="flex flex-wrap items-center gap-3 p-4 bg-card rounded-lg border">
  <Input placeholder="Search..." className="max-w-[250px]" />
  <Select><SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>...</Select>
  <Select><SelectTrigger className="w-[150px]"><SelectValue placeholder="Category" /></SelectTrigger>...</Select>
  <Button variant="outline" size="sm">Reset</Button>
</div>
```

### Master-Detail Layout

```tsx
<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={35} minSize={25}>
    <ScrollArea className="h-[calc(100vh-200px)]">
      {/* List items */}
    </ScrollArea>
  </ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={65}>
    {/* Detail view */}
  </ResizablePanel>
</ResizablePanelGroup>
```

### Empty State Pattern

```tsx
<div className="flex flex-col items-center justify-center py-16 text-center">
  <Inbox className="h-12 w-12 text-muted-foreground mb-4" />
  <h3 className="text-lg font-semibold mb-2">No items yet</h3>
  <p className="text-muted-foreground mb-6 max-w-sm">
    Get started by creating your first item.
  </p>
  <Button>Create Item</Button>
</div>
```

### Error State Pattern

```tsx
<div className="flex flex-col items-center justify-center py-16 text-center">
  <AlertCircle className="h-12 w-12 text-destructive mb-4" />
  <h3 className="text-lg font-semibold mb-2">Something went wrong</h3>
  <p className="text-muted-foreground mb-6">Unable to load data. Please try again.</p>
  <Button variant="outline" onClick={retry}>Retry</Button>
</div>
```

### Loading State Pattern

```tsx
// Skeleton loading
<div className="space-y-4">
  {Array.from({ length: 3 }).map((_, i) => (
    <div key={i} className="flex items-center gap-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  ))}
</div>
```

---

## Governance & Rules

### Component States (All 8 Required)

Every interactive component must handle:

| State    | Implementation                                        |
| -------- | ----------------------------------------------------- |
| Default  | Base visual state                                     |
| Hover    | `hover:` — subtle bg/shadow change, ease-out on leave |
| Active   | `active:scale-[0.97]` — press feedback                |
| Focus    | `focus-visible:ring-2 ring-ring ring-offset-2`        |
| Disabled | `disabled:opacity-50 disabled:pointer-events-none`    |
| Loading  | Skeleton or spinner replacing content                 |
| Error    | Inline message near source, `text-destructive`        |
| Success  | Brief confirmation, auto-dismiss                      |

### Do's and Don'ts

**Do:**
- Use semantic tokens (`bg-primary`, `text-foreground`) — never raw colors
- Use `cn()` for all className merges
- Add `aria-label` on icon-only buttons
- Provide `alt` text on all images
- Use `<Label>` with `htmlFor` on every form input
- Include empty states for all lists/tables
- Test both light and dark modes

**Don't:**
- Use inline `style={{ color: "#002F6C" }}` — use tokens
- Use `transition: all` — specify properties
- Skip focus indicators
- Use `<div>` for interactive elements — use `<button>` or `<a>`
- Hard-code pixel values — use Tailwind spacing scale
- Nest interactive elements (button inside button)
- Use `localStorage` for auth/roles — use server-side validation

### Accessibility (WCAG 2.1 AA)

- **Color Contrast:** 4.5:1 normal text, 3:1 large text
- **Keyboard:** All interactive elements via Tab, Enter/Space
- **Focus:** Visible rings using `focus-visible` (not `focus`)
- **Screen Readers:** Semantic HTML, ARIA from Radix
- **Motion:** Respect `prefers-reduced-motion`
- **Touch Targets:** Minimum 44×44px
- **Labels:** All inputs must have associated labels

### Content Guidelines

| Element        | Rule                                          | Example                           |
| -------------- | --------------------------------------------- | --------------------------------- |
| Button labels  | Verb + noun, sentence case                    | "Save changes", "Add user"        |
| Error messages | What happened + how to fix                    | "Email is required. Enter a valid email." |
| Helper text    | Clarify expectations                          | "Must be at least 8 characters"   |
| Empty states   | Value + one action                            | "No reports yet. Create your first report." |
| Headings       | Sentence case, descriptive                    | "Equipment overview"              |
| Placeholders   | Example values, not instructions              | "name@company.com" not "Enter email" |

---

## Dark Mode

Powered by **next-themes** with class-based toggling.

### Setup (already configured)

```tsx
// App.tsx wraps with ThemeProvider
<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
  {children}
</ThemeProvider>
```

### Using Theme in Components

```tsx
import { useTheme } from "next-themes";

const { theme, setTheme } = useTheme();
// theme: "light" | "dark" | "system"
```

### Rules
1. **Never use raw colors** — always semantic tokens
2. All token overrides live in `.dark` block in `src/index.css`
3. Test every component in both modes
4. Use `dark:` prefix only when token-based styling is insufficient

---

## Naming Conventions

### Files

| Type         | Convention                  | Example                       |
| ------------ | --------------------------- | ----------------------------- |
| UI component | `kebab-case.tsx`            | `src/components/ui/button.tsx` |
| Page         | `PascalCase.tsx`            | `src/pages/Index.tsx`         |
| Hook         | `use-kebab-case.tsx`        | `src/hooks/use-mobile.tsx`    |
| Utility      | `kebab-case.ts`             | `src/lib/utils.ts`            |

### Components

| Convention         | Rule                                    |
| ------------------ | --------------------------------------- |
| Export name        | PascalCase matching usage               |
| Props interface    | `ComponentNameProps`                    |
| Ref forwarding     | Use `React.forwardRef` for all UI primitives |
| DisplayName        | Set on all forwardRef components         |

### Tailwind

- Use semantic tokens: `bg-primary` not `bg-[#002F6C]`
- Use spacing scale: `p-4` not `p-[17px]`
- Responsive: mobile-first, add `sm:`, `md:`, `lg:` as needed
- States: `hover:`, `focus-visible:`, `disabled:`, `active:`

---

## Icons

**Library:** Lucide React

```tsx
import { Search, Plus, Trash2, Settings, ChevronRight } from "lucide-react";

// Standard sizes
<Search className="h-4 w-4" />   // 16px — inline, buttons
<Search className="h-5 w-5" />   // 20px — nav items
<Search className="h-6 w-6" />   // 24px — section headers
<Search className="h-8 w-8" />   // 32px — empty states
<Search className="h-12 w-12" /> // 48px — hero illustrations
```

**Rules:**
- Always pair with `aria-label` when used alone (no adjacent text)
- Use `text-muted-foreground` for decorative icons
- Use `text-foreground` for actionable icons
- Size follows 4px scale: 16, 20, 24, 32, 48

---

## File Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui primitives
│   │   ├── button.tsx         # Button with variants
│   │   ├── input.tsx          # Text input
│   │   ├── label.tsx          # Form label
│   │   ├── card.tsx           # Card container
│   │   ├── badge.tsx          # Status badge
│   │   ├── table.tsx          # Data table
│   │   ├── tabs.tsx           # Tab navigation
│   │   ├── dialog.tsx         # Modal dialog
│   │   ├── sheet.tsx          # Side panel
│   │   ├── select.tsx         # Select dropdown
│   │   ├── checkbox.tsx       # Checkbox
│   │   ├── radio-group.tsx    # Radio buttons
│   │   ├── switch.tsx         # Toggle switch
│   │   ├── slider.tsx         # Range slider
│   │   ├── progress.tsx       # Progress bar
│   │   ├── avatar.tsx         # User avatar
│   │   ├── alert.tsx          # Alert banner
│   │   ├── tooltip.tsx        # Tooltip
│   │   ├── popover.tsx        # Popover
│   │   ├── dropdown-menu.tsx  # Dropdown menu
│   │   ├── context-menu.tsx   # Right-click menu
│   │   ├── accordion.tsx      # Collapsible sections
│   │   ├── breadcrumb.tsx     # Breadcrumb nav
│   │   ├── pagination.tsx     # Page navigation
│   │   ├── skeleton.tsx       # Loading placeholder
│   │   ├── calendar.tsx       # Date picker calendar
│   │   ├── command.tsx        # Command palette
│   │   ├── resizable.tsx      # Split panes
│   │   ├── scroll-area.tsx    # Custom scrollbar
│   │   ├── separator.tsx      # Divider line
│   │   ├── form.tsx           # Form primitives
│   │   ├── sonner.tsx         # Toast notifications
│   │   └── sidebar.tsx        # App sidebar
│   ├── AppSidebar.tsx         # Navigation sidebar
│   ├── CodeBlock.tsx          # Copyable code snippet
│   ├── DesignSystemLayout.tsx # Layout shell
│   ├── NavLink.tsx            # Active-aware nav link
│   ├── ThemeProvider.tsx      # next-themes provider
│   └── ThemeToggle.tsx        # Light/Dark/System toggle
├── pages/
│   ├── foundations/           # Color, Typography, Spacing, etc.
│   ├── components/            # Buttons, Inputs, Data Display, etc.
│   ├── governance/            # Anatomy, States, A11y, Brand, etc.
│   ├── samples/               # Dashboard, Asset Mgmt, User Mgmt, etc.
│   ├── Index.tsx              # Home page
│   ├── DesignTokensPage.tsx   # Token reference
│   ├── PatternsPage.tsx       # Layout patterns
│   └── NotFound.tsx           # 404 page
├── hooks/
│   ├── use-mobile.tsx         # Mobile breakpoint detection
│   └── use-toast.ts           # Toast hook
├── lib/
│   └── utils.ts               # cn() helper
├── index.css                  # Design tokens (CSS custom properties)
└── main.tsx                   # App entry point

tailwind.config.ts             # Tailwind theme extension
```

---

## Routes Reference

| Route                          | Page                    | Category     |
| ------------------------------ | ----------------------- | ------------ |
| `/`                            | Home / Overview         | —            |
| `/tokens`                      | Design Tokens           | Reference    |
| `/foundations/colors`          | Colors                  | Foundations  |
| `/foundations/typography`      | Typography              | Foundations  |
| `/foundations/spacing`         | Spacing                 | Foundations  |
| `/foundations/iconography`     | Iconography             | Foundations  |
| `/foundations/motion`          | Motion                  | Foundations  |
| `/foundations/borders-shadows` | Borders & Shadows       | Foundations  |
| `/foundations/layout-grid`     | Layout & Grid           | Foundations  |
| `/components/buttons`         | Buttons                 | Components   |
| `/components/inputs`          | Inputs                  | Components   |
| `/components/data-display`    | Data Display            | Components   |
| `/components/feedback`        | Feedback                | Components   |
| `/components/navigation`      | Navigation              | Components   |
| `/components/overlays`        | Overlays                | Components   |
| `/components/enterprise`      | Enterprise              | Components   |
| `/components/system-states`   | System States           | Components   |
| `/patterns`                   | Patterns                | Patterns     |
| `/governance/anatomy`         | Component Anatomy       | Governance   |
| `/governance/states`          | States Reference        | Governance   |
| `/governance/accessibility`   | Accessibility           | Governance   |
| `/governance/responsive`      | Responsive              | Governance   |
| `/governance/usage`           | Usage Guidelines        | Governance   |
| `/governance/content`         | Content Guidelines      | Governance   |
| `/governance/brand`           | Brand & Dark Mode       | Governance   |
| `/governance/versioning`      | Versioning              | Governance   |
| `/samples/dashboard`          | Dashboard               | Samples      |
| `/samples/asset-management`   | Asset Management        | Samples      |
| `/samples/user-management`    | User Management         | Samples      |
| `/samples/user-profile`       | User Profile            | Samples      |
| `/samples/search-results`     | Search Results          | Samples      |
| `/samples/error-pages`        | Error Pages             | Samples      |
| `/samples/confirmation-flows` | Confirmation Flows      | Samples      |

---

## Versioning & Contribution

### Semantic Versioning

| Type  | When                                                  | Example       |
| ----- | ----------------------------------------------------- | ------------- |
| MAJOR | Breaking: API changes, token renames, removals         | 1.0 → 2.0    |
| MINOR | New components, variants, tokens (backward-compatible) | 1.0 → 1.1    |
| PATCH | Bug fixes, a11y improvements, doc updates              | 1.0.0 → 1.0.1 |

### Contribution Workflow

1. **Proposal** — RFC with use case, API surface, accessibility plan
2. **Review** — Design System Team reviews
3. **Implementation** — Follow anatomy model, state coverage, a11y checklist
4. **Documentation** — Add usage guidelines, dos/don'ts, code examples
5. **Release** — Version bump, changelog, migration guide

### Governance Principles

- **Consistency over novelty** — Reuse existing patterns first
- **Accessibility is non-negotiable** — WCAG AA every component, every release
- **Document everything** — Undocumented = nonexistent
- **Deprecate, don't delete** — Mark deprecated for 2 versions before removal
- **Test in context** — Components must work in real product screens
- **One source of truth** — This document is the canonical reference

---

*RRDS v1.0.0 — Regal Rexnord Design System — March 2026*
