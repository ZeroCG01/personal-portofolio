"use client";

import { useEffect } from "react";

export function ScrollToTabBar() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(
      '[data-purpose="profile-header"]'
    );
    if (!header) return;

    const navbarTop = header.offsetHeight;
    window.scrollTo({
      top: navbarTop,
      behavior: "instant",
    });
  }, []);

  return null;
}
