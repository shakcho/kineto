"use client";

import * as React from "react";
import {
  DndContext,
  KeyboardSensor,
  MeasuringStrategy,
  MouseSensor,
  TouchSensor,
  closestCenter,
  type DragEndEvent,
  type UniqueIdentifier,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  defaultAnimateLayoutChanges,
  horizontalListSortingStrategy,
  useSortable,
  verticalListSortingStrategy,
  type AnimateLayoutChanges,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Transform } from "@dnd-kit/utilities";
import {
  type Cell,
  type ColumnDef,
  type ColumnFiltersState,
  type ColumnOrderState,
  type ColumnPinningPosition,
  type ColumnPinningState,
  type Header,
  type OnChangeFn,
  type PaginationState,
  type Row,
  type RowData,
  type RowSelectionState,
  type SortingState,
  columnFilteringFeature,
  columnOrderingFeature,
  columnPinningFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_equalsString,
  filterFn_includesString,
  filterFn_weakEquals,
  flexRender,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Filter,
  GripVertical,
  MoreHorizontal,
  Pin,
  Search,
  X,
} from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/cn";
import { fadeUp, staggerContainer } from "@/lib/motion-presets";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";

/* -------------------------------------------------------------------------------------------------
 * Features (TanStack Table v9 — opt-in, tree-shakeable)
 * ----------------------------------------------------------------------------------------------- */

const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  columnOrderingFeature,
  columnPinningFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric },
  filterFns: {
    includesString: filterFn_includesString,
    equalsString: filterFn_equalsString,
    weakEquals: filterFn_weakEquals,
  },
  columnMeta: {} as DataTableColumnMeta,
});

type DataTableFeatures = typeof dataTableFeatures;

export type DataTableFilterType = "text" | "select" | "number" | "boolean" | "custom";

export interface DataTableFilterOption {
  label: React.ReactNode;
  value: string;
}

export interface DataTableColumnFilterConfig {
  /** Filter control to render. Defaults to `"text"`. */
  type?: DataTableFilterType;
  placeholder?: string;
  /** Options for `type: "select"` / `"boolean"`. */
  options?: DataTableFilterOption[];
  /** Custom filter UI. */
  render?: (ctx: {
    value: unknown;
    setValue: (value: unknown) => void;
    clear: () => void;
  }) => React.ReactNode;
}

export interface DataTableColumnMeta {
  align?: "left" | "center" | "right";
  className?: string;
  enableOrdering?: boolean;
  filter?: DataTableColumnFilterConfig | false;
}

/* -------------------------------------------------------------------------------------------------
 * Public types
 * ----------------------------------------------------------------------------------------------- */

export interface DataTableColumn<TData extends RowData> {
  /** Stable column id (defaults to `key`). */
  id?: string;
  /** Used as the default id / accessor key. */
  key: string;
  header: React.ReactNode;
  /**
   * How each cell is rendered. Prefer this for custom UI (avatars, badges, …).
   * Receives the original row. Wins over `format`.
   */
  cell?: (row: TData) => React.ReactNode;
  /**
   * How the accessed value is displayed when `cell` is omitted.
   * Use for simple value formatting without touching the whole row.
   */
  format?: (value: unknown, row: TData) => React.ReactNode;
  /** Override accessor when `key` is not a field on the row. */
  accessorKey?: keyof TData & string;
  accessorFn?: (row: TData) => unknown;
  align?: "left" | "center" | "right";
  className?: string;
  enableSorting?: boolean;
  enablePinning?: boolean;
  /** Enable filtering for this column. Pass a config to pick the control type. */
  filter?: boolean | DataTableColumnFilterConfig;
  enableColumnFilter?: boolean;
  enableOrdering?: boolean;
  size?: number;
  minSize?: number;
  maxSize?: number;
}

export interface DataTablePaginationOptions {
  pageSize?: number;
  pageSizeOptions?: number[];
  /** 0-based page index when controlled. */
  pageIndex?: number;
  onPageChange?: (pageIndex: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  pageCount?: number;
  manualPagination?: boolean;
  rowCount?: number;
}

export interface DataTableInfiniteOptions {
  hasMore: boolean;
  isLoading?: boolean;
  onLoadMore: () => void;
  rootMargin?: string;
}

export interface DataTableProps<TData extends RowData>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  columns: DataTableColumn<TData>[];
  data: TData[];
  getRowId?: (row: TData, index: number) => string;

  enableSorting?: boolean;
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
  /** Server-side sorting — skip client sort model. */
  manualSorting?: boolean;

  enableColumnFilters?: boolean;
  columnFilters?: ColumnFiltersState;
  onColumnFiltersChange?: OnChangeFn<ColumnFiltersState>;
  /** Server-side filtering — skip client filter model. */
  manualFiltering?: boolean;

  /** Fired when a column filter UI is shown/hidden. */
  onFilterOpenChange?: (columnId: string, open: boolean) => void;
  /** Fired when a filter value is committed (typing / select). */
  onFilterApply?: (columnId: string, value: unknown) => void;
  /** Fired when a column filter is cleared. */
  onFilterClear?: (columnId: string) => void;

  enableGlobalFilter?: boolean;
  globalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;
  globalFilterPlaceholder?: string;

  enableRowSelection?: boolean;
  enableMultiRowSelection?: boolean;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;

  enableColumnOrdering?: boolean;
  columnOrder?: ColumnOrderState;
  onColumnOrderChange?: OnChangeFn<ColumnOrderState>;

  enableColumnPinning?: boolean;
  columnPinning?: ColumnPinningState;
  onColumnPinningChange?: OnChangeFn<ColumnPinningState>;
  /** Fired when a column is pinned/unpinned via the header menu. */
  onPinColumn?: (columnId: string, position: ColumnPinningPosition) => void;

  enableRowOrdering?: boolean;
  onRowOrderChange?: (rows: TData[]) => void;

  /** Client or manual page pagination. Mutually exclusive with `infinite`. */
  pagination?: boolean | DataTablePaginationOptions;
  onPaginationChange?: OnChangeFn<PaginationState>;
  onNextPage?: (pageIndex: number) => void;
  onPreviousPage?: (pageIndex: number) => void;

  /** Infinite / load-more scrolling. Mutually exclusive with `pagination`. */
  infinite?: DataTableInfiniteOptions;

  toolbar?: React.ReactNode | ((ctx: { selectedCount: number }) => React.ReactNode);
  emptyMessage?: React.ReactNode;
  animateRows?: boolean;
}

/* -------------------------------------------------------------------------------------------------
 * Helpers
 * ----------------------------------------------------------------------------------------------- */

const alignClass = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

const SELECT_COL_ID = "__select";
const REORDER_COL_ID = "__reorder";

function getUtilityColumnIds(options: {
  enableRowOrdering: boolean;
  enableRowSelection: boolean;
}): string[] {
  const ids: string[] = [];
  if (options.enableRowOrdering) ids.push(REORDER_COL_ID);
  if (options.enableRowSelection) ids.push(SELECT_COL_ID);
  return ids;
}

/** Keep drag/select columns locked at the start of the pin region. */
function withPinnedUtilities(
  pinning: ColumnPinningState,
  utilityIds: string[]
): ColumnPinningState {
  if (!utilityIds.length) return pinning;
  const utilSet = new Set(utilityIds);
  return {
    start: [
      ...utilityIds,
      ...pinning.start.filter((id) => !utilSet.has(id)),
    ],
    end: pinning.end.filter((id) => !utilSet.has(id)),
  };
}

/** Keep drag/select columns locked at the front of column order. */
function withOrderedUtilities(order: ColumnOrderState, utilityIds: string[]): ColumnOrderState {
  if (!utilityIds.length) return order;
  const utilSet = new Set(utilityIds);
  return [...utilityIds, ...order.filter((id) => !utilSet.has(id))];
}

function resolveFilterConfig(
  col: DataTableColumn<RowData>,
  enableColumnFilters: boolean
): DataTableColumnFilterConfig | false {
  if (col.filter === false || col.enableColumnFilter === false) return false;
  if (typeof col.filter === "object") return { type: "text", ...col.filter };
  if (col.filter === true || col.enableColumnFilter === true || enableColumnFilters) {
    return { type: "text" };
  }
  return false;
}

function hasAnyColumnFilter(columns: DataTableColumn<RowData>[]): boolean {
  return columns.some(
    (col) =>
      col.filter === true ||
      typeof col.filter === "object" ||
      col.enableColumnFilter === true
  );
}

function filterFnForType(
  type: DataTableFilterType | undefined
): "includesString" | "equalsString" | "weakEquals" {
  switch (type) {
    case "select":
    case "boolean":
      return "equalsString";
    case "number":
      return "weakEquals";
    case "custom":
    case "text":
    default:
      return "includesString";
  }
}

function toColumnDef<TData extends RowData>(
  col: DataTableColumn<TData>,
  options: { enableSorting: boolean; enableColumnFilters: boolean; enablePinning: boolean }
): ColumnDef<DataTableFeatures, TData> {
  const id = col.id ?? col.key;
  const filterConfig = resolveFilterConfig(
    col as DataTableColumn<RowData>,
    options.enableColumnFilters
  );
  const enableColumnFilter = filterConfig !== false;

  const base = {
    id,
    header: () => col.header,
    cell: (info: { row: { original: TData }; getValue: () => unknown }) => {
      if (col.cell) return col.cell(info.row.original);
      const value = info.getValue();
      if (col.format) return col.format(value, info.row.original);
      return value == null ? "" : String(value);
    },
    enableSorting: col.enableSorting ?? options.enableSorting,
    enablePinning: col.enablePinning ?? options.enablePinning,
    enableColumnFilter,
    filterFn: filterFnForType(
      filterConfig === false ? undefined : filterConfig.type
    ),
    size: col.size,
    minSize: col.minSize,
    maxSize: col.maxSize,
    meta: {
      align: col.align ?? "left",
      className: col.className,
      enableOrdering: col.enableOrdering,
      filter: filterConfig,
    } satisfies DataTableColumnMeta,
  };

  if (col.accessorFn) {
    return { ...base, accessorFn: col.accessorFn };
  }
  if (col.accessorKey) {
    return { ...base, accessorKey: col.accessorKey };
  }
  return {
    ...base,
    accessorFn: (row: TData) => (row as Record<string, unknown>)[col.key],
  };
}

function getPinnedStyles(
  column: {
    getIsPinned: () => false | "start" | "end";
    getStart: (p?: "start" | "end" | "center") => number;
    getAfter: (p?: "start" | "end" | "center") => number;
  },
  isHeader: boolean,
  options?: { hideShadow?: boolean }
): React.CSSProperties {
  const pinned = column.getIsPinned();
  if (!pinned) return {};

  return {
    position: "sticky",
    ...(pinned === "start"
      ? { insetInlineStart: `${column.getStart("start")}px` }
      : { insetInlineEnd: `${column.getAfter("end")}px` }),
    zIndex: isHeader ? 3 : 2,
    ...(options?.hideShadow ? {} : {}),
  };
}

/* -------------------------------------------------------------------------------------------------
 * Sortable header / row shells
 * ----------------------------------------------------------------------------------------------- */

const ROW_SORT_TRANSITION = {
  duration: 280,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

const COL_SORT_TRANSITION = {
  duration: 280,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

/** Animate siblings into the gap while sorting — never on initial mount (that inverted fadeUp). */
const rowAnimateLayoutChanges: AnimateLayoutChanges = (args) => {
  if (args.isSorting || args.wasDragging) {
    return defaultAnimateLayoutChanges(args);
  }
  return false;
};

const columnAnimateLayoutChanges: AnimateLayoutChanges = (args) => {
  if (args.isSorting || args.wasDragging) {
    return defaultAnimateLayoutChanges(args);
  }
  return false;
};

type ColumnDragFrame = {
  transform: Transform | null;
  transition: string | undefined;
  isDragging: boolean;
};

type ColumnDragStore = {
  subscribe: (onStoreChange: () => void) => () => void;
  getFrame: (columnId: string) => ColumnDragFrame | undefined;
  setFrame: (columnId: string, frame: ColumnDragFrame | null) => void;
};

const ColumnDragStoreContext = React.createContext<ColumnDragStore | null>(null);

function framesEqual(a: ColumnDragFrame | undefined, b: ColumnDragFrame): boolean {
  if (!a) return false;
  return (
    a.isDragging === b.isDragging &&
    a.transition === b.transition &&
    a.transform?.x === b.transform?.x &&
    a.transform?.y === b.transform?.y &&
    a.transform?.scaleX === b.transform?.scaleX &&
    a.transform?.scaleY === b.transform?.scaleY
  );
}

function ColumnDragBridgeProvider({ children }: { children: React.ReactNode }) {
  const store = React.useMemo<ColumnDragStore>(() => {
    const frames = new Map<string, ColumnDragFrame>();
    const listeners = new Set<() => void>();

    const emit = () => {
      listeners.forEach((listener) => listener());
    };

    return {
      subscribe(onStoreChange) {
        listeners.add(onStoreChange);
        return () => {
          listeners.delete(onStoreChange);
        };
      },
      getFrame(columnId) {
        return frames.get(columnId);
      },
      setFrame(columnId, frame) {
        const current = frames.get(columnId);
        if (frame == null) {
          if (!current) return;
          frames.delete(columnId);
          emit();
          return;
        }
        if (framesEqual(current, frame)) return;
        frames.set(columnId, frame);
        emit();
      },
    };
  }, []);

  return (
    <ColumnDragStoreContext.Provider value={store}>
      {children}
    </ColumnDragStoreContext.Provider>
  );
}

const emptyColumnDragSubscribe = () => () => {};

function useColumnDragFrame(columnId: string): ColumnDragFrame | undefined {
  const store = React.useContext(ColumnDragStoreContext);
  return React.useSyncExternalStore(
    store ? store.subscribe : emptyColumnDragSubscribe,
    () => store?.getFrame(columnId),
    () => undefined
  );
}

function usePublishColumnDragFrame(
  columnId: string,
  enabled: boolean,
  transform: Transform | null,
  transition: string | undefined,
  isDragging: boolean
) {
  const store = React.useContext(ColumnDragStoreContext);

  React.useLayoutEffect(() => {
    if (!enabled || !store) return;
    store.setFrame(columnId, { transform, transition, isDragging });
    // Primitives only — `transform` identity changes every render from dnd-kit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    store,
    enabled,
    columnId,
    transform?.x,
    transform?.y,
    transform?.scaleX,
    transform?.scaleY,
    transition,
    isDragging,
  ]);

  React.useEffect(() => {
    if (!enabled || !store) return;
    return () => {
      store.setFrame(columnId, null);
    };
  }, [store, enabled, columnId]);
}

function normalizeFilterValue(value: unknown): unknown {
  if (value == null) return undefined;
  if (typeof value === "string" && value.trim() === "") return undefined;
  return value;
}

function ColumnFilterControl({
  config,
  value,
  onChange,
  onClear,
}: {
  config: DataTableColumnFilterConfig;
  value: unknown;
  onChange: (value: unknown) => void;
  onClear: () => void;
}) {
  const type = config.type ?? "text";
  const placeholder = config.placeholder ?? "Filter…";

  if (config.render) {
    return (
      <>
        {config.render({
          value,
          setValue: onChange,
          clear: onClear,
        })}
      </>
    );
  }

  if (type === "select" || type === "boolean") {
    const options =
      config.options ??
      (type === "boolean"
        ? [
            { label: "True", value: "true" },
            { label: "False", value: "false" },
          ]
        : []);
    const selectValue = value == null ? "" : String(value);

    return (
      <div className="flex items-center gap-1">
        <Select
          value={selectValue || undefined}
          onValueChange={(next) => onChange(next)}
        >
          <SelectTrigger className="h-8 px-2 text-xs font-normal normal-case tracking-normal">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectValue ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 shrink-0"
            aria-label="Clear filter"
            onClick={onClear}
          >
            <X className="size-3.5" />
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <Input
      autoFocus
      type={type === "number" ? "number" : "text"}
      value={value == null ? "" : String(value)}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="h-8 px-2 text-xs font-normal normal-case tracking-normal"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClear();
      }}
    />
  );
}

function SortableHeaderCell<TData extends RowData>({
  header,
  enableOrdering,
  enablePinning,
  onFilterOpenChange,
  onFilterApply,
  onFilterClear,
  onPinColumn,
  children,
}: {
  header: Header<DataTableFeatures, TData, unknown>;
  enableOrdering: boolean;
  enablePinning: boolean;
  onFilterOpenChange?: (columnId: string, open: boolean) => void;
  onFilterApply?: (columnId: string, value: unknown) => void;
  onFilterClear?: (columnId: string) => void;
  onPinColumn?: (columnId: string, position: ColumnPinningPosition) => void;
  children: React.ReactNode;
}) {
  const meta = header.column.columnDef.meta;
  const filterConfig = meta?.filter;
  const canOrder =
    enableOrdering &&
    header.column.id !== SELECT_COL_ID &&
    header.column.id !== REORDER_COL_ID &&
    meta?.enableOrdering !== false;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: header.column.id,
    disabled: !canOrder,
    animateLayoutChanges: columnAnimateLayoutChanges,
    transition: COL_SORT_TRANSITION,
  });

  usePublishColumnDragFrame(
    header.column.id,
    canOrder,
    transform,
    transition,
    isDragging
  );

  const [filterOpen, setFilterOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const pinned = header.column.getIsPinned();
  const canPin = enablePinning && header.column.getCanPin();
  const canFilter = header.column.getCanFilter() && filterConfig !== false;
  const showMenu = canPin || canFilter;
  const rawFilterValue = header.column.getFilterValue();
  const hasActiveFilter = normalizeFilterValue(rawFilterValue) !== undefined;
  const isUtilityCol =
    header.column.id === SELECT_COL_ID || header.column.id === REORDER_COL_ID;

  const setFilterOpenSafe = (open: boolean) => {
    setFilterOpen(open);
    onFilterOpenChange?.(header.column.id, open);
  };

  const applyFilterValue = (value: unknown) => {
    const next = normalizeFilterValue(value);
    header.column.setFilterValue(next);
    if (next === undefined) {
      onFilterClear?.(header.column.id);
    } else {
      onFilterApply?.(header.column.id, next);
    }
  };

  const clearFilterValue = () => {
    header.column.setFilterValue(undefined);
    setFilterOpenSafe(false);
    onFilterClear?.(header.column.id);
  };

  const pinColumn = (position: ColumnPinningPosition) => {
    header.column.pin(position);
    onPinColumn?.(header.column.id, position);
  };

  return (
    <th
      ref={setNodeRef}
      colSpan={header.colSpan}
      style={{
        width: header.getSize(),
        transform: CSS.Translate.toString(transform),
        transition,
        opacity: isDragging ? 0.92 : 1,
        zIndex: isDragging ? 20 : undefined,
        position: isDragging ? "relative" : undefined,
        boxShadow: isDragging
          ? "0 10px 28px -10px hsl(var(--foreground) / 0.2)"
          : undefined,
        ...getPinnedStyles(header.column, true, { hideShadow: isUtilityCol }),
      }}
      className={cn(
        "group/header relative border-b border-border bg-card text-xs font-medium uppercase tracking-wide text-muted-foreground",
        isUtilityCol ? "px-1.5 py-2.5" : "px-3 py-2.5",
        alignClass[meta?.align ?? "left"],
        meta?.className,
        pinned && !isUtilityCol && "shadow-[1px_0_0_0_hsl(var(--border))]",
        pinned === "end" && !isUtilityCol && "shadow-[-1px_0_0_0_hsl(var(--border))]"
      )}
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1">
          {canOrder ? (
            <button
              type="button"
              className="inline-flex size-6 shrink-0 cursor-grab items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground active:cursor-grabbing group-hover/header:opacity-100"
              aria-label={`Reorder ${header.column.id} column`}
              {...attributes}
              {...listeners}
            >
              <GripVertical className="size-3.5" />
            </button>
          ) : null}
          <div className="min-w-0 flex-1">{children}</div>
          {showMenu ? (
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "size-6 shrink-0 transition-opacity hover:bg-muted",
                    menuOpen || hasActiveFilter
                      ? "opacity-100"
                      : "opacity-0 group-hover/header:opacity-100"
                  )}
                  aria-label={`${header.column.id} column options`}
                >
                  <MoreHorizontal className="size-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuLabel>Column</DropdownMenuLabel>
                {canFilter ? (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={() => setFilterOpenSafe(!filterOpen)}
                    >
                      <Filter className="size-4" />
                      {filterOpen ? "Hide filter" : "Filter"}
                    </DropdownMenuItem>
                    {hasActiveFilter ? (
                      <DropdownMenuItem onSelect={clearFilterValue}>
                        <X className="size-4" />
                        Clear filter
                      </DropdownMenuItem>
                    ) : null}
                  </>
                ) : null}
                {canPin ? (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={() => pinColumn("start")}>
                      <Pin className="size-4" />
                      Pin start
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => pinColumn("end")}>
                      <Pin className="size-4" />
                      Pin end
                    </DropdownMenuItem>
                    {pinned ? (
                      <DropdownMenuItem onSelect={() => pinColumn(false)}>
                        <X className="size-4" />
                        Unpin
                      </DropdownMenuItem>
                    ) : null}
                  </>
                ) : null}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
        </div>
        {canFilter && filterOpen && filterConfig ? (
          <div onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
            <ColumnFilterControl
              config={filterConfig}
              value={rawFilterValue}
              onChange={applyFilterValue}
              onClear={clearFilterValue}
            />
          </div>
        ) : null}
      </div>
    </th>
  );
}

function BodyCell<TData extends RowData>({
  cell,
  dragHandleProps,
  isDragging: isRowDragging,
}: {
  cell: Cell<DataTableFeatures, TData, unknown>;
  dragHandleProps?: React.HTMLAttributes<HTMLButtonElement>;
  isDragging?: boolean;
}) {
  const meta = cell.column.columnDef.meta;
  const pinned = cell.column.getIsPinned();
  const isSelect = cell.column.id === SELECT_COL_ID;
  const isReorder = cell.column.id === REORDER_COL_ID;
  const isUtility = isSelect || isReorder;
  const columnDrag = useColumnDragFrame(cell.column.id);
  const isColumnDragging = columnDrag?.isDragging ?? false;

  if (isReorder) {
    return (
      <td
        style={{
          ...getPinnedStyles(cell.column, false, { hideShadow: true }),
          transform: CSS.Translate.toString(columnDrag?.transform ?? null),
          transition: columnDrag?.transition,
        }}
        className="w-6 px-0 py-3 align-middle bg-card"
      >
        <button
          type="button"
          className={cn(
            "mx-auto flex size-6 cursor-grab items-center justify-center rounded-md text-muted-foreground transition-opacity hover:bg-muted hover:text-foreground active:cursor-grabbing",
            isRowDragging ? "opacity-100" : "opacity-0 group-hover/row:opacity-100"
          )}
          aria-label="Reorder row"
          {...dragHandleProps}
        >
          <GripVertical className="size-3.5" />
        </button>
      </td>
    );
  }

  return (
    <td
      style={{
        width: cell.column.getSize(),
        ...getPinnedStyles(cell.column, false, { hideShadow: isUtility }),
        transform: CSS.Translate.toString(columnDrag?.transform ?? null),
        transition: columnDrag?.transition,
        opacity: isColumnDragging ? 0.92 : undefined,
        zIndex: isColumnDragging ? 20 : undefined,
        position: isColumnDragging ? "relative" : undefined,
        boxShadow: isColumnDragging
          ? "0 10px 28px -10px hsl(var(--foreground) / 0.2)"
          : undefined,
        backgroundColor: isColumnDragging ? "hsl(var(--card))" : undefined,
      }}
      className={cn(
        "align-middle text-sm text-foreground",
        isSelect ? "w-9 bg-card px-1.5 py-3" : "px-3 py-3",
        alignClass[meta?.align ?? "left"],
        meta?.className,
        pinned && !isUtility && "bg-card shadow-[1px_0_0_0_hsl(var(--border))]",
        pinned === "end" && !isUtility && "shadow-[-1px_0_0_0_hsl(var(--border))]"
      )}
    >
      {flexRender(cell.column.columnDef.cell, cell.getContext())}
    </td>
  );
}

function SortableBodyRow<TData extends RowData>({
  row,
  enableRowOrdering,
  animateRows,
}: {
  row: Row<DataTableFeatures, TData>;
  enableRowOrdering: boolean;
  animateRows: boolean;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: row.id,
    disabled: !enableRowOrdering,
    animateLayoutChanges: rowAnimateLayoutChanges,
    transition: ROW_SORT_TRANSITION,
  });

  const dragHandleProps = enableRowOrdering
    ? ({ ...attributes, ...listeners } as React.HTMLAttributes<HTMLButtonElement>)
    : undefined;

  const isSortingTransform =
    !!transform && (transform.x !== 0 || transform.y !== 0 || isDragging);

  const rowStyle: React.CSSProperties = {
    position: "relative",
    zIndex: isDragging ? 20 : 0,
    boxShadow: isDragging
      ? "0 10px 28px -10px hsl(var(--foreground) / 0.2)"
      : undefined,
    backgroundColor: isDragging ? "hsl(var(--card))" : undefined,
    // Only apply dnd-kit's CSS transition while actively sorting — otherwise it
    // overrides Motion's entrance tween and the stagger reads as fade-down.
    ...(enableRowOrdering && isSortingTransform ? { transition } : {}),
    ...(isDragging ? { opacity: 0.92 } : {}),
    ...(!animateRows
      ? { transform: CSS.Transform.toString(transform) }
      : {}),
  };

  const rowClassName = cn(
    "group/row border-b border-border last:border-0",
    !enableRowOrdering && "transition-colors",
    !isDragging && "hover:bg-muted/40",
    row.getIsSelected() && "bg-muted/50"
  );

  const cells = row.getVisibleCells().map((cell) => (
    <BodyCell
      key={cell.id}
      cell={cell}
      isDragging={isDragging}
      dragHandleProps={
        cell.column.id === REORDER_COL_ID ? dragHandleProps : undefined
      }
    />
  ));

  if (!animateRows) {
    return (
      <tr
        ref={setNodeRef}
        style={rowStyle}
        className={rowClassName}
        data-state={row.getIsSelected() ? "selected" : undefined}
      >
        {cells}
      </tr>
    );
  }

  return (
    <motion.tr
      ref={setNodeRef}
      variants={fadeUp}
      style={rowStyle}
      className={rowClassName}
      data-state={row.getIsSelected() ? "selected" : undefined}
      // Keep Motion's generated fadeUp transform intact; append dnd-kit on top.
      transformTemplate={
        enableRowOrdering
          ? (_props, generated) => {
              const dnd = CSS.Transform.toString(transform);
              return dnd ? `${generated} ${dnd}` : generated;
            }
          : undefined
      }
    >
      {cells}
    </motion.tr>
  );
}

/* -------------------------------------------------------------------------------------------------
 * Infinite scroll sentinel
 * ----------------------------------------------------------------------------------------------- */

function InfiniteSentinel({
  hasMore,
  isLoading,
  onLoadMore,
  rootMargin = "200px",
}: DataTableInfiniteOptions) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !isLoading) onLoadMore();
      },
      { rootMargin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, isLoading, onLoadMore, rootMargin]);

  if (!hasMore && !isLoading) return null;

  return (
    <div ref={ref} className="flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground">
      {isLoading ? (
        <>
          <Spinner size="sm" />
          Loading more…
        </>
      ) : (
        "Scroll to load more"
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------------------------------
 * DataTable
 * ----------------------------------------------------------------------------------------------- */

export function DataTable<TData extends RowData>({
  columns,
  data,
  getRowId,
  enableSorting = true,
  sorting: sortingProp,
  onSortingChange,
  manualSorting = false,
  enableColumnFilters = false,
  columnFilters: columnFiltersProp,
  onColumnFiltersChange,
  manualFiltering = false,
  onFilterOpenChange,
  onFilterApply,
  onFilterClear,
  enableGlobalFilter = false,
  globalFilter: globalFilterProp,
  onGlobalFilterChange,
  globalFilterPlaceholder = "Search…",
  enableRowSelection = false,
  enableMultiRowSelection = true,
  rowSelection: rowSelectionProp,
  onRowSelectionChange,
  enableColumnOrdering = false,
  columnOrder: columnOrderProp,
  onColumnOrderChange,
  enableColumnPinning = false,
  columnPinning: columnPinningProp,
  onColumnPinningChange,
  onPinColumn,
  enableRowOrdering = false,
  onRowOrderChange,
  pagination = false,
  onPaginationChange,
  onNextPage,
  onPreviousPage,
  infinite,
  toolbar,
  emptyMessage = "No results.",
  animateRows = true,
  className,
  ...props
}: DataTableProps<TData>) {
  const paginationEnabled = Boolean(pagination) && !infinite;
  const paginationOptions: DataTablePaginationOptions =
    typeof pagination === "object" ? pagination : {};
  const columnFiltersActive =
    enableColumnFilters || hasAnyColumnFilter(columns as DataTableColumn<RowData>[]);

  const [sorting, setSorting] = React.useState<SortingState>(sortingProp ?? []);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    columnFiltersProp ?? []
  );
  const [globalFilter, setGlobalFilter] = React.useState(globalFilterProp ?? "");
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>(
    rowSelectionProp ?? {}
  );
  const [columnPinning, setColumnPinning] = React.useState<ColumnPinningState>(() =>
    withPinnedUtilities(columnPinningProp ?? { start: [], end: [] }, getUtilityColumnIds({
      enableRowOrdering,
      enableRowSelection,
    }))
  );
  const [paginationState, setPaginationState] = React.useState({
    pageIndex: paginationOptions.pageIndex ?? 0,
    pageSize: paginationOptions.pageSize ?? (paginationEnabled ? 10 : Math.max(data.length, 1)),
  });
  const [orderedData, setOrderedData] = React.useState(data);

  React.useEffect(() => {
    setOrderedData(data);
  }, [data]);

  React.useEffect(() => {
    if (sortingProp) setSorting(sortingProp);
  }, [sortingProp]);
  React.useEffect(() => {
    if (columnFiltersProp) setColumnFilters(columnFiltersProp);
  }, [columnFiltersProp]);
  React.useEffect(() => {
    if (globalFilterProp !== undefined) setGlobalFilter(globalFilterProp);
  }, [globalFilterProp]);
  React.useEffect(() => {
    if (rowSelectionProp) setRowSelection(rowSelectionProp);
  }, [rowSelectionProp]);
  React.useEffect(() => {
    const utilityIds = getUtilityColumnIds({ enableRowOrdering, enableRowSelection });
    setColumnPinning((prev) => {
      const next = withPinnedUtilities(columnPinningProp ?? prev, utilityIds);
      if (
        next.start.length === prev.start.length &&
        next.end.length === prev.end.length &&
        next.start.every((id, i) => id === prev.start[i]) &&
        next.end.every((id, i) => id === prev.end[i])
      ) {
        return prev;
      }
      return next;
    });
  }, [columnPinningProp, enableRowOrdering, enableRowSelection]);

  React.useEffect(() => {
    if (!paginationEnabled) {
      setPaginationState((prev) => {
        const pageSize = Math.max(orderedData.length, 1);
        if (prev.pageIndex === 0 && prev.pageSize === pageSize) return prev;
        return { pageIndex: 0, pageSize };
      });
      return;
    }
    setPaginationState((prev) => {
      const pageIndex = paginationOptions.pageIndex ?? prev.pageIndex;
      const pageSize = paginationOptions.pageSize ?? prev.pageSize;
      if (prev.pageIndex === pageIndex && prev.pageSize === pageSize) return prev;
      return { pageIndex, pageSize };
    });
  }, [
    paginationEnabled,
    paginationOptions.pageIndex,
    paginationOptions.pageSize,
    orderedData.length,
  ]);

  const utilityColumnIds = React.useMemo(
    () => getUtilityColumnIds({ enableRowOrdering, enableRowSelection }),
    [enableRowOrdering, enableRowSelection]
  );

  const leafColumnIds = React.useMemo(() => {
    const ids = columns.map((c) => c.id ?? c.key);
    if (enableRowSelection) ids.unshift(SELECT_COL_ID);
    if (enableRowOrdering) ids.unshift(REORDER_COL_ID);
    return ids;
  }, [columns, enableRowSelection, enableRowOrdering]);

  const [columnOrder, setColumnOrder] = React.useState<ColumnOrderState>(
    () => withOrderedUtilities(columnOrderProp ?? leafColumnIds, utilityColumnIds)
  );

  React.useEffect(() => {
    if (columnOrderProp) {
      setColumnOrder(withOrderedUtilities(columnOrderProp, utilityColumnIds));
      return;
    }
    setColumnOrder((prev) => {
      const next = leafColumnIds.filter((id) => prev.includes(id));
      const missing = leafColumnIds.filter((id) => !prev.includes(id));
      return withOrderedUtilities([...next, ...missing], utilityColumnIds);
    });
  }, [leafColumnIds, columnOrderProp, utilityColumnIds]);

  const tableColumns = React.useMemo<ColumnDef<DataTableFeatures, TData>[]>(() => {
    const defs: ColumnDef<DataTableFeatures, TData>[] = columns.map((col) =>
      toColumnDef(col, {
        enableSorting,
        enableColumnFilters: columnFiltersActive,
        enablePinning: enableColumnPinning,
      })
    );

    if (enableRowSelection) {
      defs.unshift({
        id: SELECT_COL_ID,
        size: 36,
        enableSorting: false,
        enablePinning: false,
        enableColumnFilter: false,
        meta: { enableOrdering: false },
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected()
                ? true
                : table.getIsSomePageRowsSelected()
                  ? "indeterminate"
                  : false
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
      });
    }

    if (enableRowOrdering) {
      defs.unshift({
        id: REORDER_COL_ID,
        size: 24,
        enableSorting: false,
        enablePinning: false,
        enableColumnFilter: false,
        header: () => <span className="sr-only">Reorder</span>,
        cell: () => null,
        meta: { enableOrdering: false },
      });
    }

    return defs;
  }, [columns, enableSorting, columnFiltersActive, enableColumnPinning, enableRowSelection, enableRowOrdering]);

  const handleSortingChange: OnChangeFn<SortingState> = (updater) => {
    setSorting((old) => {
      const next = typeof updater === "function" ? updater(old) : updater;
      onSortingChange?.(next);
      return next;
    });
  };

  const handleColumnFiltersChange: OnChangeFn<ColumnFiltersState> = (updater) => {
    setColumnFilters((old) => {
      const next = typeof updater === "function" ? updater(old) : updater;
      // Drop empty/undefined filter entries so clearing fully restores rows
      const cleaned = next.filter((f) => normalizeFilterValue(f.value) !== undefined);
      onColumnFiltersChange?.(cleaned);
      return cleaned;
    });
  };

  const handleGlobalFilterChange = (value: string) => {
    const next = value.trim() === "" ? "" : value;
    setGlobalFilter(next);
    onGlobalFilterChange?.(next);
  };

  const handleRowSelectionChange: OnChangeFn<RowSelectionState> = (updater) => {
    setRowSelection((old) => {
      const next = typeof updater === "function" ? updater(old) : updater;
      onRowSelectionChange?.(next);
      return next;
    });
  };

  const handleColumnOrderChange: OnChangeFn<ColumnOrderState> = (updater) => {
    setColumnOrder((old) => {
      const next = typeof updater === "function" ? updater(old) : updater;
      const locked = withOrderedUtilities(next, utilityColumnIds);
      onColumnOrderChange?.(locked);
      return locked;
    });
  };

  const handleColumnPinningChange: OnChangeFn<ColumnPinningState> = (updater) => {
    setColumnPinning((old) => {
      const next = typeof updater === "function" ? updater(old) : updater;
      const locked = withPinnedUtilities(next, utilityColumnIds);
      onColumnPinningChange?.(locked);
      return locked;
    });
  };

  const handlePaginationChange: OnChangeFn<PaginationState> = (updater) => {
    setPaginationState((old) => {
      const next = typeof updater === "function" ? updater(old) : updater;
      onPaginationChange?.(next);
      paginationOptions.onPageChange?.(next.pageIndex);
      if (next.pageSize !== old.pageSize) {
        paginationOptions.onPageSizeChange?.(next.pageSize);
      }
      return next;
    });
  };

  const table = useTable({
    features: dataTableFeatures,
    data: orderedData,
    columns: tableColumns,
    getRowId: getRowId
      ? (row, index) => String(getRowId(row, index))
      : undefined,
    enableSorting,
    enableMultiRowSelection,
    enableRowSelection,
    enableColumnPinning,
    enableColumnFilters: columnFiltersActive,
    enableGlobalFilter,
    manualSorting,
    manualFiltering,
    manualPagination: paginationOptions.manualPagination,
    pageCount: paginationOptions.pageCount,
    rowCount: paginationOptions.rowCount,
    autoResetPageIndex: true,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      rowSelection,
      columnOrder,
      columnPinning,
      pagination: paginationState,
    },
    onSortingChange: handleSortingChange,
    onColumnFiltersChange: handleColumnFiltersChange,
    onGlobalFilterChange: handleGlobalFilterChange,
    onRowSelectionChange: handleRowSelectionChange,
    onColumnOrderChange: handleColumnOrderChange,
    onColumnPinningChange: handleColumnPinningChange,
    onPaginationChange: handlePaginationChange,
  });

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const isColumnDrag =
      leafColumnIds.includes(activeId) && leafColumnIds.includes(overId);

    if (isColumnDrag && enableColumnOrdering) {
      if (utilityColumnIds.includes(activeId) || utilityColumnIds.includes(overId)) {
        return;
      }
      handleColumnOrderChange((order) => {
        const oldIndex = order.indexOf(activeId);
        const newIndex = order.indexOf(overId);
        if (oldIndex < 0 || newIndex < 0) return order;
        return arrayMove(order, oldIndex, newIndex);
      });
      return;
    }

    if (enableRowOrdering) {
      setOrderedData((rows) => {
        const ids = rows.map((row, index) =>
          getRowId ? String(getRowId(row, index)) : String(index)
        );
        const oldIndex = ids.indexOf(activeId);
        const newIndex = ids.indexOf(overId);
        if (oldIndex < 0 || newIndex < 0) return rows;
        const next = arrayMove(rows, oldIndex, newIndex);
        onRowOrderChange?.(next);
        return next;
      });
    }
  };

  const rows = table.getRowModel().rows;
  const selectedCount = Object.keys(table.state.rowSelection).filter(
    (id) => table.state.rowSelection[id]
  ).length;
  const pageCount = Math.max(table.getPageCount(), 1);
  const pageIndex = table.state.pagination.pageIndex;

  const headerGroups = table.getHeaderGroups();
  const sortableColumnIds = table.getAllLeafColumns().map((c) => c.id) as UniqueIdentifier[];
  const sortableRowIds = rows.map((r) => r.id) as UniqueIdentifier[];

  // Remount stagger on page/filter changes so new rows don't stay stuck at opacity 0
  // after the parent has already animated to "visible".
  const bodyMotionKey = `${paginationState.pageIndex}:${JSON.stringify(columnFilters)}:${globalFilter}`;
  const Body = animateRows ? motion.tbody : "tbody";
  const bodyMotionProps = animateRows
    ? {
        variants: staggerContainer(0.04),
        initial: "hidden" as const,
        animate: "visible" as const,
      }
    : {};

  return (
    <div className={cn("flex w-full flex-col gap-3", className)} {...props}>
      {(enableGlobalFilter || toolbar) && (
        <div className="flex flex-wrap items-center gap-3">
          {enableGlobalFilter ? (
            <div className="relative min-w-[12rem] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={globalFilter}
                onChange={(e) => handleGlobalFilterChange(e.target.value)}
                placeholder={globalFilterPlaceholder}
                className="pl-9"
              />
            </div>
          ) : null}
          {typeof toolbar === "function" ? toolbar({ selectedCount }) : toolbar}
          {enableRowSelection && selectedCount > 0 ? (
            <span className="text-sm text-muted-foreground">
              {selectedCount} selected
            </span>
          ) : null}
        </div>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
        onDragEnd={handleDragEnd}
      >
        <ColumnDragBridgeProvider>
        <div className="w-full overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <thead>
              {headerGroups.map((headerGroup) => (
                <tr key={headerGroup.id}>
                  <SortableContext
                    items={sortableColumnIds}
                    strategy={horizontalListSortingStrategy}
                  >
                    {headerGroup.headers.map((header) => {
                      if (header.isPlaceholder) {
                        return (
                          <th key={header.id} colSpan={header.colSpan} className="p-0" />
                        );
                      }

                      const canSort = header.column.getCanSort();
                      const sorted = header.column.getIsSorted();

                      return (
                        <SortableHeaderCell
                          key={header.id}
                          header={header}
                          enableOrdering={enableColumnOrdering}
                          enablePinning={enableColumnPinning}
                          onFilterOpenChange={onFilterOpenChange}
                          onFilterApply={onFilterApply}
                          onFilterClear={onFilterClear}
                          onPinColumn={onPinColumn}
                        >
                          {header.column.id === SELECT_COL_ID ||
                          header.column.id === REORDER_COL_ID ? (
                            flexRender(header.column.columnDef.header, header.getContext())
                          ) : (
                            <button
                              type="button"
                              className={cn(
                                "inline-flex max-w-full items-center gap-1.5 rounded-md text-left transition-colors",
                                canSort && "hover:text-foreground"
                              )}
                              onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                              disabled={!canSort}
                            >
                              <span className="truncate">
                                {flexRender(header.column.columnDef.header, header.getContext())}
                              </span>
                              {canSort ? (
                                sorted === "asc" ? (
                                  <ArrowUp className="size-3.5 shrink-0" />
                                ) : sorted === "desc" ? (
                                  <ArrowDown className="size-3.5 shrink-0" />
                                ) : (
                                  <ArrowUpDown className="size-3.5 shrink-0 opacity-40" />
                                )
                              ) : null}
                            </button>
                          )}
                        </SortableHeaderCell>
                      );
                    })}
                  </SortableContext>
                </tr>
              ))}
            </thead>

            <SortableContext items={sortableRowIds} strategy={verticalListSortingStrategy}>
              <Body key={bodyMotionKey} {...bodyMotionProps}>
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={Math.max(table.getAllLeafColumns().length, 1)}
                      className="px-4 py-10 text-center text-sm text-muted-foreground"
                    >
                      {emptyMessage}
                    </td>
                  </tr>
                ) : (
                  rows.map((row) => (
                    <SortableBodyRow
                      key={row.id}
                      row={row}
                      enableRowOrdering={enableRowOrdering}
                      animateRows={animateRows}
                    />
                  ))
                )}
              </Body>
            </SortableContext>
          </table>

          {infinite ? <InfiniteSentinel {...infinite} /> : null}
        </div>
        </ColumnDragBridgeProvider>
      </DndContext>

      {paginationEnabled ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Page {pageIndex + 1} of {pageCount}
            {enableRowSelection && selectedCount > 0
              ? ` · ${selectedCount} selected`
              : null}
          </p>
          <div className="flex items-center gap-3">
            {paginationOptions.pageSizeOptions?.length ? (
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                Rows
                <select
                  className="h-9 rounded-lg border border-input bg-card px-2 text-sm text-foreground shadow-xs"
                  value={table.state.pagination.pageSize}
                  onChange={(e) => table.setPageSize(Number(e.target.value))}
                >
                  {paginationOptions.pageSizeOptions.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <Pagination
              page={pageIndex + 1}
              total={pageCount}
              onPageChange={(page) => {
                const nextIndex = page - 1;
                const current = table.state.pagination.pageIndex;
                table.setPageIndex(nextIndex);
                if (nextIndex > current) onNextPage?.(nextIndex);
                if (nextIndex < current) onPreviousPage?.(nextIndex);
              }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
