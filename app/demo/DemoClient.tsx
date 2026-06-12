"use client";

// Counter + 4 distinct lucide-react icons. With 3 icons the page hydrates;
// with 4 the boundary sticks in `$~` (throttled reveal) in `next start`
// production mode and the button never responds. The icon count is just a
// reliable proxy for SSR HTML size (~±60 bytes flips the behavior).
import { useState } from "react";
import { Sparkles, Loader2, AlertTriangle, RotateCcw } from "lucide-react";

export function DemoClient() {
  const [n, setN] = useState(0);
  return (
    <main style={{ padding: 40, fontFamily: "system-ui" }}>
      <h1>Hydration repro</h1>
      <p>
        <Sparkles size={16} /> <Loader2 size={16} /> <AlertTriangle size={16} /> <RotateCcw size={16} />
      </p>
      <button onClick={() => setN((v) => v + 1)} style={{ padding: "8px 16px", fontSize: 16 }}>
        Clicked {n} times
      </button>
      <p>If this page hydrated, the button increments. In production builds it does not.</p>
    </main>
  );
}
