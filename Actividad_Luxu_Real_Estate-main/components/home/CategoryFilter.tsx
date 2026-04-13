'use client'

import * as React from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

const categories = [
  { value: 'all', label: 'All' },
  { value: 'house', label: 'House' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'villa', label: 'Villa' },
  { value: 'penthouse', label: 'Penthouse' },
]

export default function CategoryFilter() {
  const [value, setValue] = React.useState('all')

  return (
    <div className="flex items-center justify-center gap-3 py-2 px-4 -mx-4 overflow-x-auto hide-scroll">
      <div className="flex gap-3">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setValue(cat.value)}
            className={cn(
              "whitespace-nowrap px-5 py-2 rounded-full border text-sm font-medium transition-all",
              value === cat.value
                ? "border-primary bg-primary text-primary-foreground shadow-lg"
                : "border-border bg-background text-muted-foreground hover:text-foreground hover:border-primary/50"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>
      
      <Separator orientation="vertical" className="h-6 bg-border mx-2 hidden sm:block" />
      
      <Button variant="ghost" className="whitespace-nowrap flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm hover:bg-accent transition-colors">
        <SlidersHorizontal className="h-4 w-4" />
        Filters
      </Button>
    </div>
  )
}
