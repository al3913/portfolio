'use client'

import { useState } from 'react';
import Button from '@/components/Button';

export default function ButtonPlayground() {
  const [loading, setLoading] = useState(false);
  return (
    <>
      <label className="flex gap-2 items-center text-neutral-100">
        Loading
        <input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} />
      </label>
      <div className="flex gap-3 sm:flex-col">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button loading={loading} size="sm"> Button </Button>
          <Button loading={loading} size="sm" variant="secondary"> Button </Button>
          <Button loading={loading} size="sm" variant="ghost"> Button </Button>
          <Button loading={loading} size="sm" variant="danger"> Button </Button>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button loading={loading} size="md"> Button </Button>
          <Button loading={loading} size="md" variant="secondary"> Button </Button>
          <Button loading={loading} size="md" variant="ghost"> Button </Button>
          <Button loading={loading} size="md" variant="danger"> Button </Button>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button loading={loading} size="lg"> Button </Button>
          <Button loading={loading} size="lg" variant="secondary"> Button </Button>
          <Button loading={loading} size="lg" variant="ghost"> Button </Button>
          <Button loading={loading} size="lg" variant="danger"> Button </Button>
        </div>
      </div>
    </>
  )
}
