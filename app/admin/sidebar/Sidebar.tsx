"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import DesktopSidebar from "./DesktopSidebar";
import MobileTopbar from "./MobileTopbar";

type Props = {
  adminName?: string;
};

export default function Sidebar({
  adminName = "Admin",
}: Props) {
  const pathname = usePathname();

  const DESKTOP_WIDTH = 280;
  const COLLAPSED_WIDTH = 80;

  const [width, setWidth] =
    useState(DESKTOP_WIDTH);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [isTablet, setIsTablet] =
    useState(false);

  const isDragging = useRef(false);

  const startX = useRef(0);

  const startWidth = useRef(
    DESKTOP_WIDTH
  );

  const MIN_WIDTH = COLLAPSED_WIDTH;
  const MAX_WIDTH = DESKTOP_WIDTH;

  // ===================================
  // CHECK SCREEN SIZE
  // ===================================
useEffect(() => {
  const checkScreen = () => {
    const tablet =
      window.innerWidth < 1024;

    setIsTablet((prev) => {
      // only trigger if breakpoint changed
      if (prev !== tablet) {
        if (tablet) {
          // auto collapse on tablet
          setWidth(
            COLLAPSED_WIDTH
          );
        } else {
          // auto expand on desktop
          setWidth(
            DESKTOP_WIDTH
          );
        }
      }

      return tablet;
    });
  };

  checkScreen();

  window.addEventListener(
    "resize",
    checkScreen
  );

  return () => {
    window.removeEventListener(
      "resize",
      checkScreen
    );
  };
}, []);

  // ===================================
  // DESKTOP RESIZE
  // ===================================
  const handleMouseDown = (
    e: React.MouseEvent
  ) => {
    // disable resize on tablet
    if (isTablet) return;

    isDragging.current = true;

    startX.current = e.clientX;

    startWidth.current = width;
  };

  const handleMouseMove = (
    e: MouseEvent
  ) => {
    if (!isDragging.current) return;

    const delta =
      e.clientX - startX.current;

    let newWidth =
      startWidth.current + delta;

    if (newWidth < MIN_WIDTH) {
      newWidth = MIN_WIDTH;
    }

    if (newWidth > MAX_WIDTH) {
      newWidth = MAX_WIDTH;
    }

    setWidth(newWidth);
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;

    isDragging.current = false;

    setWidth(
      width < 140
        ? MIN_WIDTH
        : MAX_WIDTH
    );
  };

  useEffect(() => {
    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    window.addEventListener(
      "mouseup",
      handleMouseUp
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      window.removeEventListener(
        "mouseup",
        handleMouseUp
      );
    };
  }, [width]);

  return (
    <>
      <MobileTopbar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        pathname={pathname}
        adminName={adminName}
      />

      <DesktopSidebar
        width={width}
        pathname={pathname}
        adminName={adminName}
        handleMouseDown={
          handleMouseDown
        }
      />
    </>
  );
}