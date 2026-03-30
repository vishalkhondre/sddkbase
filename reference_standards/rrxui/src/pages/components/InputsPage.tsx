import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, Check, ChevronsUpDown, Upload, X, Search, Clock, TrendingUp } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";

/* ─── Multi-Select ─── */
const tagOptions = ["Motor", "Pump", "Conveyor", "Gearbox", "Bearing", "Sensor"];
function MultiSelectDemo() {
  const [selected, setSelected] = useState<string[]>(["Motor", "Pump"]);
  const toggle = (val: string) =>
    setSelected((s) => s.includes(val) ? s.filter((x) => x !== val) : [...s, val]);
  return (
    <div className="space-y-2">
      <Label>Asset Types</Label>
      <div className="flex flex-wrap gap-1.5 p-2 border rounded-md min-h-[40px]">
        {selected.map((t) => (
          <Badge key={t} variant="secondary" className="gap-1 text-xs">
            {t}<X className="h-3 w-3 cursor-pointer" onClick={() => toggle(t)} />
          </Badge>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {tagOptions.filter((o) => !selected.includes(o)).map((o) => (
          <Badge key={o} variant="outline" className="cursor-pointer text-xs hover:bg-muted" onClick={() => toggle(o)}>
            + {o}
          </Badge>
        ))}
      </div>
    </div>
  );
}

/* ─── Autocomplete ─── */
const assetNames = ["Motor-XR200", "Motor-XR300", "Pump-A100", "Pump-B200", "Conveyor-C1", "Gearbox-G50"];
function AutocompleteDemo() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  return (
    <div className="space-y-2">
      <Label>Asset Search</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" role="combobox" aria-expanded={open} className="w-full justify-between font-normal">
            {value || "Search assets..."}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
          <Command>
            <CommandInput placeholder="Type to search..." />
            <CommandList>
              <CommandEmpty>No asset found.</CommandEmpty>
              <CommandGroup>
                {assetNames.map((name) => (
                  <CommandItem key={name} onSelect={() => { setValue(name); setOpen(false); }}>
                    <Check className={cn("mr-2 h-4 w-4", value === name ? "opacity-100" : "opacity-0")} />
                    {name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

/* ─── Date Picker ─── */
function DatePickerDemo() {
  const [date, setDate] = useState<Date>();
  return (
    <div className="space-y-2">
      <Label>Installation Date</Label>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP") : "Pick a date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar mode="single" selected={date} onSelect={setDate} initialFocus className={cn("p-3 pointer-events-auto")} />
        </PopoverContent>
      </Popover>
    </div>
  );
}

/* ─── Time Picker (simple) ─── */
function TimePickerDemo() {
  return (
    <div className="space-y-2">
      <Label htmlFor="time">Scheduled Time</Label>
      <Input id="time" type="time" defaultValue="09:30" className="max-w-[160px]" />
      <p className="text-xs text-muted-foreground">24-hour format</p>
    </div>
  );
}

/* ─── File Upload ─── */
function FileUploadDemo() {
  const [files, setFiles] = useState<string[]>([]);
  return (
    <div className="space-y-3">
      <Label>Attachments</Label>
      <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 cursor-pointer hover:bg-muted/50 transition-colors">
        <Upload className="h-8 w-8 text-muted-foreground mb-2" />
        <span className="text-sm font-medium">Click to upload or drag & drop</span>
        <span className="text-xs text-muted-foreground mt-1">PDF, PNG, JPG up to 10MB</span>
        <input
          type="file"
          className="hidden"
          multiple
          onChange={(e) => {
            const names = Array.from(e.target.files || []).map((f) => f.name);
            setFiles((prev) => [...prev, ...names]);
          }}
        />
      </label>
      {files.length > 0 && (
        <div className="space-y-1.5">
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-sm p-2 bg-muted/50 rounded">
              <span className="flex-1 truncate">{f}</span>
              <X className="h-3.5 w-3.5 cursor-pointer text-muted-foreground" onClick={() => setFiles(files.filter((_, j) => j !== i))} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Search Bar ─── */
const recentSearches = ["Motor-XR200", "Building A assets", "Critical alerts"];
const searchSuggestions = [
  { label: "Motor-XR200", category: "Asset" },
  { label: "Pump-A100", category: "Asset" },
  { label: "Critical alerts", category: "Filter" },
  { label: "Building A", category: "Location" },
  { label: "Maintenance overdue", category: "Filter" },
];

function SearchBarDemo() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = query.length > 0
    ? searchSuggestions.filter((s) => s.label.toLowerCase().includes(query.toLowerCase()))
    : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search assets, locations, alerts..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          className="pl-9 pr-4"
        />
      </div>
      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-md border bg-popover shadow-md">
          {query.length === 0 && (
            <div className="p-2">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium px-2 py-1">Recent</p>
              {recentSearches.map((r) => (
                <button key={r} onClick={() => { setQuery(r); setOpen(false); }} className="flex items-center gap-2 w-full px-2 py-1.5 text-sm rounded hover:bg-muted text-left">
                  <Clock className="h-3.5 w-3.5 text-muted-foreground" />{r}
                </button>
              ))}
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium px-2 py-1 mt-2">Trending</p>
              {["High priority motors", "Overdue inspections"].map((t) => (
                <button key={t} onClick={() => { setQuery(t); setOpen(false); }} className="flex items-center gap-2 w-full px-2 py-1.5 text-sm rounded hover:bg-muted text-left">
                  <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" />{t}
                </button>
              ))}
            </div>
          )}
          {filtered.length > 0 && (
            <div className="p-2">
              {filtered.map((s) => (
                <button key={s.label} onClick={() => { setQuery(s.label); setOpen(false); }} className="flex items-center justify-between w-full px-2 py-1.5 text-sm rounded hover:bg-muted">
                  <span>{s.label}</span>
                  <Badge variant="outline" className="text-[10px] px-1.5 py-0">{s.category}</Badge>
                </button>
              ))}
            </div>
          )}
          {query.length > 0 && filtered.length === 0 && (
            <div className="p-4 text-center text-sm text-muted-foreground">No results for "{query}"</div>
          )}
        </div>
      )}
    </div>
  );
}

export default function InputsPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Input Components</h1>
      <p className="rrds-page-subtitle">Form controls for data entry. All inputs include focus, error, and disabled states.</p>

      <Section title="Search Bar">
        <p className="text-sm text-muted-foreground mb-4">Search with recent queries, trending suggestions, and categorized results.</p>
        <SearchBarDemo />
      </Section>

      <Section title="Text Input">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="default">Default</Label>
            <Input id="default" placeholder="Enter value..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="disabled">Disabled</Label>
            <Input id="disabled" placeholder="Disabled" disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="error">With Error</Label>
            <Input id="error" className="border-destructive" defaultValue="Invalid entry" />
            <p className="text-xs text-destructive">This field is required</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="help">With Help Text</Label>
            <Input id="help" placeholder="your@email.com" />
            <p className="text-xs text-muted-foreground">We'll never share your email.</p>
          </div>
        </div>
      </Section>

      <Section title="Textarea">
        <div className="max-w-md space-y-2">
          <Label>Description</Label>
          <Textarea placeholder="Enter a detailed description..." rows={4} />
          <p className="text-xs text-muted-foreground">Max 500 characters</p>
        </div>
      </Section>

      <Section title="Select">
        <div className="max-w-xs space-y-2">
          <Label>Asset Type</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select type..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="motor">Motor</SelectItem>
              <SelectItem value="pump">Pump</SelectItem>
              <SelectItem value="conveyor">Conveyor</SelectItem>
              <SelectItem value="gearbox">Gearbox</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Section>

      <Section title="Multi-Select">
        <div className="max-w-md">
          <MultiSelectDemo />
        </div>
      </Section>

      <Section title="Autocomplete">
        <div className="max-w-xs">
          <AutocompleteDemo />
        </div>
      </Section>

      <Section title="Date Picker">
        <div className="max-w-xs">
          <DatePickerDemo />
        </div>
      </Section>

      <Section title="Time Picker">
        <TimePickerDemo />
      </Section>

      <Section title="File Upload">
        <div className="max-w-md">
          <FileUploadDemo />
        </div>
      </Section>

      <Section title="Checkbox & Toggle">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Checkbox id="terms" />
            <Label htmlFor="terms" className="font-normal">Accept terms and conditions</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="checked" defaultChecked />
            <Label htmlFor="checked" className="font-normal">Checked state</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="dis" disabled />
            <Label htmlFor="dis" className="font-normal text-muted-foreground">Disabled</Label>
          </div>
          <div className="border-t pt-4 flex items-center gap-3">
            <Switch id="notifications" />
            <Label htmlFor="notifications">Enable notifications</Label>
          </div>
        </div>
      </Section>

      <Section title="Radio Group">
        <RadioGroup defaultValue="daily">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="daily" id="daily" />
            <Label htmlFor="daily" className="font-normal">Daily</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="weekly" id="weekly" />
            <Label htmlFor="weekly" className="font-normal">Weekly</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="monthly" id="monthly" />
            <Label htmlFor="monthly" className="font-normal">Monthly</Label>
          </div>
        </RadioGroup>
      </Section>

      <Section title="Code">
        <CodeBlock
          title="Input components usage"
          code={`import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";

// Text input with label
<Label htmlFor="name">Name</Label>
<Input id="name" placeholder="Enter value..." />

// With error state
<Input className="border-destructive" />
<p className="text-xs text-destructive">This field is required</p>

// Select
<Select>
  <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
  <SelectContent>
    <SelectItem value="motor">Motor</SelectItem>
  </SelectContent>
</Select>

// Checkbox & Switch
<Checkbox id="terms" />
<Switch id="notifications" />`}
        />
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div className="rrds-card">{children}</div>
    </div>
  );
}
