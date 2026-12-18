'use client'

import { useState } from 'react';
import Button from '@/components/Button';
import { Send } from "@/icons/iconoir";

export default function ButtonPlayground() {
  const sizes: ("sm" | "md" | "lg")[] = ["sm", "md", "lg"];
  const [loading, setLoading] = useState(false);
  return (
    <>
      <label className="flex type-label gap-2 items-center text-neutral-100">
        Loading
        <input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} />
      </label>
      <div className="flex flex-col gap-3">
        {sizes.map((size) => (
          <div key={"button" + size} className="flex gap-3 items-start">
            <Button loading={loading} size={size}> Button </Button>
            <Button loading={loading} size={size} variant="secondary"> Button </Button>
            <Button loading={loading} size={size} variant="ghost"> Button </Button>
            <Button loading={loading} size={size} variant="danger"> Button </Button>

          </div>
        ))}

        {sizes.map((size) => (
          <div key={"button" + size} className="flex gap-3 items-start">
            <Button
              loading={loading}
              size={size}
              icon={Send}
              aria-label="Send Message"
            />
            <Button
              loading={loading}
              size={size}
              icon={Send}
              aria-label="Send Message"
              variant="secondary"
            />
            <Button
              loading={loading}
              size={size}
              icon={Send}
              aria-label="Send Message"
              variant="ghost"
            />
            <Button
              loading={loading}
              size={size}
              icon={Send}
              aria-label="Send Message"
              variant="danger"
            />
          </div>
        ))}

        {sizes.map((size) => (
          <div key={"button" + size} className="flex gap-3 items-start">
            <Button
              loading={loading}
              size={size}
              icon={Send}
              aria-label="Send Message"
            > Send </Button>
            <Button
              loading={loading}
              size={size}
              icon={Send}
              aria-label="Send Message"
              variant="secondary"
            > Send </Button>
            <Button
              loading={loading}
              size={size}
              icon={Send}
              aria-label="Send Message"
              variant="ghost"
            > Send </Button>
            <Button
              loading={loading}
              size={size}
              icon={Send}
              aria-label="Send Message"
              variant="danger"
            > Send </Button>
          </div>
        ))}
      </div>
    </>
  )
}
