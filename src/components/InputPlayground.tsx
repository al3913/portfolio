'use client'

import { useState } from 'react';

export default function InputPlayground() {
  const sizes: ("sm" | "md" | "lg")[] = ["sm", "md", "lg"];
  const [loading, setLoading] = useState(false);
  return (
    <>
      <label className="flex gap-2 items-center text-neutral-100">
        Loading
        <input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} />
      </label>
      <div className="flex flex-col gap-3">
        {sizes.map((size) => (
          <div key={"input" + size} className="flex gap-3 items-start">

          </div>
        ))}
      </div>
    </>
  )
}
