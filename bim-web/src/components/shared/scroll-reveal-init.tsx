"use client";

import { useEffect } from "react";
import { startScrollReveal } from "@/lib/motion";

export function ScrollRevealInit() {
  useEffect(() => startScrollReveal(), []);
  return null;
}
