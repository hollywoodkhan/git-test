"use client";

import { useState } from "react";

export default function DeployTester() {
  const [count, setCount] = useState(0);

  return (
    <section className="tester" aria-label="Client interaction test">
      <div>
        <p className="eyebrow">Client component</p>
        <h2>Interaction check</h2>
        <p>
          This button runs in the browser, so it helps confirm client-side
          JavaScript is working after deployment.
        </p>
      </div>

      <div className="counter-panel">
        <span className="counter-value">{count}</span>
        <button type="button" onClick={() => setCount((value) => value + 1)}>
          Add one
        </button>
      </div>
    </section>
  );
}
