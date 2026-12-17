import {
  NAV_ITEMS,
  type NavItem,
  type NavKey,
} from "@/components/nav/island-nav-config"

interface IslandNavSsrProps {
  activeItem: NavItem
  activeKey: NavKey
}

/** Shell statis sebelum hidrasi agar SSR bebas Motion layout pada subtree tersembunyi. */
export function IslandNavSsr({ activeItem, activeKey }: IslandNavSsrProps) {
  const ActiveIcon = activeItem.icon

  return (
    <>
      <nav
        aria-label="Navigasi utama seluler"
        suppressHydrationWarning
        className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-50 -translate-x-1/2 font-sans select-none md:hidden"
      >
        <div className="flex w-max items-center gap-1 rounded-[20px] border border-white/12 bg-zinc-950/90 p-1 text-zinc-300 shadow-[0_14px_36px_-10px_rgba(0,0,0,0.75)] ring-1 ring-blue-500/20 backdrop-blur-xl">
          <a
            href={activeItem.href}
            aria-current="location"
            className="relative inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3 font-mono text-[11px] font-semibold tracking-tight text-primary-foreground shadow-[0_6px_16px_-4px_rgba(37,99,235,0.65)] ring-1 ring-white/20 ring-inset before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-['']"
          >
            <ActiveIcon
              className="size-3.5 shrink-0 text-primary-foreground"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span>{activeItem.label}</span>
          </a>
        </div>
      </nav>

      <nav
        aria-label="Navigasi utama"
        suppressHydrationWarning
        className="fixed top-[max(1rem,env(safe-area-inset-top))] left-1/2 z-50 hidden -translate-x-1/2 font-sans select-none md:flex"
      >
        <div className="flex h-13 items-center gap-1.5 rounded-[26px] border border-white/12 bg-zinc-950/88 p-1.5 text-zinc-300 shadow-[0_14px_36px_-10px_rgba(0,0,0,0.75)] ring-1 ring-blue-500/20 backdrop-blur-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = item.key === activeKey
            const Icon = item.icon
            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                aria-label={item.label}
                className={`inline-flex h-10 items-center justify-center rounded-full font-medium ${
                  isActive
                    ? "bg-primary px-4 text-[13px] font-semibold text-primary-foreground shadow-[0_6px_18px_-4px_rgba(37,99,235,0.65)] ring-1 ring-white/20 ring-inset"
                    : "size-10 text-zinc-400"
                }`}
              >
                <Icon
                  className="size-4.5 shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="ml-2 font-mono tracking-tight whitespace-nowrap"
                  >
                    {item.label}
                  </span>
                )}
              </a>
            )
          })}
        </div>
      </nav>
    </>
  )
}
