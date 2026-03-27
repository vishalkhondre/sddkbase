'use client';

import type { ExploreState, ExploreSort, ExploreStatusFilter } from '@/lib/explore-url';

interface DomainOpt {
  slug: string;
  name: string;
}
interface CatOpt {
  slug: string;
  name: string;
}
interface RoleOpt {
  slug: string;
  name: string;
}

interface Props {
  state: ExploreState;
  onChange: (next: ExploreState) => void;
  domains: DomainOpt[];
  categories: CatOpt[];
  roles: RoleOpt[];
}

const FORMATS = ['docx', 'pptx', 'html', 'png'] as const;
const PHASES = [1, 2, 3, 4] as const;

function toggleMulti(arr: string[], v: string): string[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export function ExploreFilterPanel({
  state,
  onChange,
  domains,
  categories,
  roles,
}: Props) {
  return (
    <aside className="space-y-6 lg:w-64 shrink-0">
      <div>
        <label htmlFor="explore-q" className="block text-sm font-medium mb-2">
          Search
        </label>
        <input
          id="explore-q"
          type="search"
          value={state.q}
          onChange={(e) => onChange({ ...state, q: e.target.value })}
          className="w-full min-h-[44px] rounded-md border border-input bg-background px-3 text-sm"
        />
      </div>

      <div>
        <p className="text-sm font-medium mb-2">Sort</p>
        <select
          value={state.sort}
          onChange={(e) =>
            onChange({ ...state, sort: e.target.value as ExploreSort })
          }
          className="w-full min-h-[44px] rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="alpha">Alphabetical</option>
          <option value="phase">Phase order</option>
        </select>
      </div>

      <div>
        <p className="text-sm font-medium mb-2">Status</p>
        <select
          value={state.status}
          onChange={(e) =>
            onChange({ ...state, status: e.target.value as ExploreStatusFilter })
          }
          className="w-full min-h-[44px] rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">All</option>
          <option value="published">Published</option>
          <option value="coming-soon">Coming soon</option>
        </select>
      </div>

      <fieldset>
        <legend className="text-sm font-medium mb-2">Category</legend>
        <ul className="space-y-2 max-h-40 overflow-y-auto">
          {categories.map((c) => (
            <li key={c.slug}>
              <label className="flex items-center gap-2 text-sm cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={state.category.includes(c.slug)}
                  onChange={() =>
                    onChange({ ...state, category: toggleMulti(state.category, c.slug) })
                  }
                />
                {c.name}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium mb-2">Role</legend>
        <ul className="space-y-2 max-h-40 overflow-y-auto">
          {roles.map((r) => (
            <li key={r.slug}>
              <label className="flex items-center gap-2 text-sm cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={state.role.includes(r.slug)}
                  onChange={() =>
                    onChange({ ...state, role: toggleMulti(state.role, r.slug) })
                  }
                />
                {r.name}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <div>
        <p className="text-sm font-medium mb-2">Phase</p>
        <select
          value={state.phase === null ? '' : String(state.phase)}
          onChange={(e) => {
            const v = e.target.value;
            onChange({
              ...state,
              phase: v === '' ? null : Number.parseInt(v, 10),
            });
          }}
          className="w-full min-h-[44px] rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">All phases</option>
          {PHASES.map((n) => (
            <option key={n} value={n}>
              Phase {n}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-sm font-medium mb-2">Branch</p>
        <select
          value={state.branch === null ? '' : String(state.branch)}
          onChange={(e) => {
            const v = e.target.value;
            onChange({
              ...state,
              branch: v === '' ? null : Number.parseInt(v, 10),
            });
          }}
          className="w-full min-h-[44px] rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">All branches</option>
          {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              Branch {n}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-sm font-medium mb-2">Domain</p>
        <select
          value={state.domain ?? ''}
          onChange={(e) =>
            onChange({
              ...state,
              domain: e.target.value === '' ? null : e.target.value,
            })
          }
          className="w-full min-h-[44px] rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">All domains</option>
          {domains.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="text-sm font-medium mb-2">Format</legend>
        <ul className="space-y-2">
          {FORMATS.map((f) => (
            <li key={f}>
              <label className="flex items-center gap-2 text-sm cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={state.format.includes(f)}
                  onChange={() =>
                    onChange({ ...state, format: toggleMulti(state.format, f) })
                  }
                />
                {f}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
    </aside>
  );
}
