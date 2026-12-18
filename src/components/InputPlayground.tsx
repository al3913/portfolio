'use client'

import { useState } from 'react';
import Input from '@/components/Input';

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
          <Input required key={"input" + size} label="Input" placeholder="Input" size={size} error={hasError ? "Error" : undefined} disabled={disabled} />
        ))}
      </div>
    </>
  )
}
