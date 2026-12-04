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
      <div className="flex gap-3">
        <Button loading={loading}> Button </Button>
        <Button loading={loading} variant="secondary"> Button </Button>
        <Button loading={loading} variant="ghost"> Button </Button>
        <Button loading={loading} variant="danger"> Button </Button>
      </div>
    </>
  )
}
