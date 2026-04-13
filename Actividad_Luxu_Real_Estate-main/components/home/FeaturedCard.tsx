import Image from 'next/image'
import { Heart, MapPin, BedDouble, Bath, Square } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface FeaturedCardProps {
  id: string
  image: string
  title: string
  price: string
  address: string
  beds: number
  baths: number
  sqft: string
  badge?: string
  className?: string
}

import Link from 'next/link'

export default function FeaturedCard({
  id,
  image,
  title,
  price,
  address,
  beds,
  baths,
  sqft,
  badge,
  className,
}: FeaturedCardProps) {
  return (
    <Link href={`/properties/${id}`} className={cn("block group relative rounded-xl", className)}>
      <Card className="rounded-xl overflow-hidden shadow-soft bg-white dark:bg-white/5 cursor-pointer border-none h-full flex flex-col">
        <div className="aspect-[4/3] w-full overflow-hidden relative">
          <Image
            src={image}
            alt={title}
            fill
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {badge && (
            <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic-dark dark:text-white">
              {badge}
            </div>
          )}
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center text-nordic-dark hover:bg-mosque hover:text-white transition-all">
            <Heart className="w-5 h-5" />
          </button>
          <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
        </div>
        <div className="p-6 relative flex-grow">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-medium text-nordic-dark dark:text-white group-hover:text-mosque transition-colors">
                {title}
              </h3>
              <p className="text-nordic-muted text-sm flex items-center gap-1 mt-1">
                <MapPin className="w-4 h-4" /> {address}
              </p>
            </div>
            <span className="text-xl font-semibold text-mosque dark:text-primary">{price}</span>
          </div>
          <div className="flex items-center gap-6 mt-6 pt-6 border-t border-nordic-dark/5 dark:border-white/10">
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <BedDouble className="w-5 h-5" /> {beds} Beds
            </div>
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <Bath className="w-5 h-5" /> {baths} Baths
            </div>
            <div className="flex items-center gap-2 text-nordic-muted text-sm">
              <Square className="w-5 h-5" /> {sqft}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
