import * as React from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
          Find your{' '}
          <span className="relative inline-block">
            <span className="relative z-10 font-medium">sanctuary</span>
            <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/20 -rotate-1 z-0" />
          </span>
          .
        </h1>
        
        <div className="relative group max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
          </div>
          <Input
            type="text"
            placeholder="Search by city, neighborhood, or address..."
            className="h-16 pl-12 pr-32 rounded-xl border-none bg-background shadow-lg text-lg focus-visible:ring-2 focus-visible:ring-primary transition-all"
          />
          <Button 
            className="absolute inset-y-2 right-2 px-6 h-auto bg-primary text-primary-foreground hover:bg-primary/90 font-medium rounded-lg transition-colors shadow-lg shadow-primary/20"
          >
            Search
          </Button>
        </div>
      </div>
    </section>
  )
}
