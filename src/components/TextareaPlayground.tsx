'use client'

import { useState } from 'react';
import TA from '@/components/Textarea';

export default function InputPlayground() {
  const sizes: ("sm" | "md" | "lg")[] = ["sm", "md", "lg"];
  const [hasError, setHasError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <>
      <div>
        <label className="flex type-label gap-2 items-center text-neutral-100">
          Error
          <input type="checkbox" checked={hasError} onChange={(e) => setHasError(e.target.checked)} />
        </label>
        <label className="flex type-label gap-2 items-center text-neutral-100">
          Disabled
          <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
        </label>
      </div>
      <div className="flex flex-col w-full gap-3">
        {sizes.map((size) => (
          <TA required key={"Textarea" + size} label="Textarea" placeholder="Textarea" size={size} error={hasError ? "Error" : undefined} disabled={disabled} />
        ))}
      </div>
    </>
  )
}
