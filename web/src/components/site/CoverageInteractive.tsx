"use client";

import { useState } from "react";
import { CoverageMap } from "@/components/map/CoverageMap";

export function CoverageInteractive() {
  const [active, setActive] = useState<string | null>("CGK");
  return <CoverageMap activeCode={active} onActiveChange={setActive} linkCity />;
}
