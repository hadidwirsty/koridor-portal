"use client"

import * as React from "react"
import { useReducedMotion } from "motion/react"

import { DesktopIslandNav } from "@/components/nav/desktop-island-nav"
import {
  CONTENT_FADE,
  NAV_ITEMS,
  REDUCED_TRANSITION,
  SMOOTH_SPRING,
  type NavKey,
} from "@/components/nav/island-nav-config"
import { IslandNavSsr } from "@/components/nav/island-nav-ssr"
import { MobileIslandNav } from "@/components/nav/mobile-island-nav"
import { useIslandNavState } from "@/hooks/use-island-nav-state"

export function DynamicIslandNav() {
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  const closeMenus = React.useCallback(() => {
    setIsMobileMenuOpen(false)
    setIsDesktopMenuOpen(false)
  }, [])

  const {
    mounted,
    isDesktop,
    activeKey,
    setActiveKey,
    isScrollCompact,
    isFooterVisible,
  } = useIslandNavState({ onScrollCompact: closeMenus })

  const shouldReduceMotion = useReducedMotion() ?? false
  const activeTransition = shouldReduceMotion
    ? REDUCED_TRANSITION
    : SMOOTH_SPRING
  const contentTransition = shouldReduceMotion
    ? REDUCED_TRANSITION
    : CONTENT_FADE

  const activeItem = React.useMemo(
    () => NAV_ITEMS.find((item) => item.key === activeKey) ?? NAV_ITEMS[0],
    [activeKey]
  )

  const handleSelectItem = React.useCallback(
    (key: NavKey) => {
      setActiveKey(key)
      closeMenus()
    },
    [closeMenus, setActiveKey]
  )

  if (!mounted) {
    return <IslandNavSsr activeItem={activeItem} activeKey={activeKey} />
  }

  if (!isDesktop) {
    return (
      <MobileIslandNav
        activeItem={activeItem}
        activeKey={activeKey}
        isOpen={isMobileMenuOpen}
        isFooterVisible={isFooterVisible}
        shouldReduceMotion={shouldReduceMotion}
        activeTransition={activeTransition}
        contentTransition={contentTransition}
        onOpen={() => setIsMobileMenuOpen(true)}
        onClose={() => setIsMobileMenuOpen(false)}
        onSelectItem={handleSelectItem}
      />
    )
  }

  return (
    <DesktopIslandNav
      activeItem={activeItem}
      activeKey={activeKey}
      isScrollCompact={isScrollCompact}
      isMenuOpen={isDesktopMenuOpen}
      isFooterVisible={isFooterVisible}
      shouldReduceMotion={shouldReduceMotion}
      activeTransition={activeTransition}
      contentTransition={contentTransition}
      onOpenMenu={() => setIsDesktopMenuOpen(true)}
      onCloseMenu={() => setIsDesktopMenuOpen(false)}
      onSelectItem={handleSelectItem}
    />
  )
}
