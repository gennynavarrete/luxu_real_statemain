import Image from 'next/image'
import { Heart, Bed, Bath, Square } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface PropertyCardProps {
  id: string
  image: string
  title: string
  price: string
  address: string
  beds: number
  baths: number
  sqft: string
  type: 'FOR SALE' | 'FOR RENT'
  isRental?: boolean
  className?: string
}

import Link from 'next/link'

export default function PropertyCard({
  id,
  image,
  title,
  price,
  address,
  beds,
  baths,
  sqft,
  type,
  isRental,
  className,
}: PropertyCardProps) {
  return (
    <Link href={`/properties/${id}`} className={cn("block group cursor-pointer", className)}>
      <Card className="border-none shadow-card hover:shadow-soft transition-all duration-300 h-full flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <button className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/50 rounded-full hover:bg-mosque hover:text-white transition-colors text-nordic-dark">
            <Heart className="w-4 h-4" />
          </button>
          <Badge 
            variant={type === 'FOR SALE' ? 'default' : 'secondary'}
            className={cn(
              "absolute bottom-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider",
              type === 'FOR SALE' ? "bg-nordic-dark/90 text-white" : "bg-mosque/90 text-white"
            )}
          >
            {type}
          </Badge>
        </div>
        <CardContent className="p-4 flex flex-col flex-grow">
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="font-bold text-lg text-nordic-dark dark:text-white">
              {price}
              {isRental && <span className="text-sm font-normal text-nordic-muted">/mo</span>}
            </h3>
          </div>
          <h4 className="text-nordic-dark dark:text-gray-200 font-medium truncate mb-1">
            {title}
          </h4>
          <p className="text-nordic-muted text-xs mb-4">
            {address}
          </p>
          <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100 dark:border-white/10">
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <Bed className="w-3.5 h-3.5 text-mosque/80" />
              {beds}
            </div>
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <Bath className="w-3.5 h-3.5 text-mosque/80" />
              {baths}
            </div>
            <div className="flex items-center gap-1 text-nordic-muted text-xs">
              <Square className="w-3.5 h-3.5 text-mosque/80" />
              {sqft}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
