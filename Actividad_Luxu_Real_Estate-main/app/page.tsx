import * as React from 'react'
import Hero from '@/components/home/Hero'
import CategoryFilter from '@/components/home/CategoryFilter'
import FeaturedCard from '@/components/home/FeaturedCard'
import PropertyCard from '@/components/home/PropertyCard'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const featuredProperties = [
  {
    id: 'f1',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCra-FKp81t0_OM8bWD55m2o9OOSnR_v7D0UilyExMImxyIcr9tIMZ2Py3HcC0ra_MtSsBkduMcwxUNKI9_iSXFFr_YRON1SF9hNM3fcYy-uG7N7uusL0Z367WINi1V7_GwfNQx-gsbUqLtzVi4ivFyqFQGb4qBs79bALeSFb6i3_ZnJnI1VVrN-VeZYHjfYyQI5C6zy90N3uxWZpwzIBhNoUDKKQjQ8EOEYPoyPTzhnh6b6AS3dkkFJ8t4xSDC6qjhMrQUoUPnAeM',
    title: 'The Glass Pavilion',
    price: '$5,250,000',
    address: 'Beverly Hills, California',
    beds: 5,
    baths: 4.5,
    sqft: '4,200 m²',
    badge: 'Exclusive'
  },
  {
    id: 'f2',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDurAGHzg_fpQxFal-obkFVy1Q3WLPdueAQpz0itcQiRV-WfvulnBEDJbNeV8J06q4mX7PTtXYVJjX4-mHVr_khZLZxQ_s8f6fruGqzeqALyMu8wEHRK1EsOs9f4_jPmS7FxcdzrDkR88Wz0GjaPLXkTZRoJQfur59rxYRLi-WYcW-VU_gKS39CPLOMlftvqGvW0IOk5tXgst5mJ4WQM-ICN4vkdel9ido9YFUQga0OI10i6NSe5W4owt33-2YRi_b_ltdZW2QZC5s',
    title: 'Azure Heights Penthouse',
    price: '$3,800,000',
    address: 'Downtown, Vancouver',
    beds: 3,
    baths: 3,
    sqft: '2,100 m²',
    badge: 'New Arrival'
  }
]

const recentProperties = [
  {
    id: '1',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuQ9M7U6euA6_cXmYuXnej-N5IuawAW8ds-4G1mzfqmiBc13qXsPhf9_j_zTB8gfEunrBHo8xMsxYwCw_pl8fsxbxRkmyvLR1N9Tiye5ZJG7fwlLn9MwyBanXYhE0emGwp59es1FEyQTRQbmXLUKO74Yj34ZHqrqIkOtMKhP8CmRFvfoHT5LAe10105vUhKNkxIBvtt530nfLigSUTemOOcJMVNmsgactntRJUwOBU_TZzND7BYtDklr8uZcNYlQOK5U74-ufIf-E',
    title: 'Modern Family Home',
    price: '$850,000',
    address: '123 Pine St, Seattle',
    beds: 3,
    baths: 2,
    sqft: '120m²',
    type: 'FOR SALE' as const
  },
  {
    id: '2',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4zNatD3vePhIZAi6OHHJKmamYSgeBNSKjEt32tvkkf4s6aBXCF8R4LNfDfPa9leA0t6N1OKOcP358WwZrnosbCBxSM7EaY2_P7qkx3MinRgmHQn7RvleNTwy8cLigMoR3iv0u83chBVbZYI6BcNMcqv80W-l1pIUgIWZcDIXEqtUatrsojSGfM0lTNDZpkBntBUkRY6NB4ZUymYNYvTHXKbO8NZ6N6uoyuuHqcaRWKzHCNXkOR3p-_EVFAHR8QwijIY_m1mefPZ4',
    title: 'Urban Loft',
    price: '$3,200',
    address: '456 Elm Ave, Portland',
    beds: 1,
    baths: 1,
    sqft: '85m²',
    type: 'FOR RENT' as const,
    isRental: true
  },
  {
    id: '3',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARQWC19e7mleUpjb8CWLztEv_svJeRFOaC2i-9r9GctFuX5Barzhfai9wNM1WW8bcGlqdFM32d3KPf7SItom5ijdHOz5rGGQPeT7PlWs8-y9LkfcsHLQqsLxalhxP94XJo76_mAMp7T2dVj3hPKHNzTDLLiS6ujSdSsyo3onxQthp4ZkVE8op92gyTLUUucaGaxO8vJvyhH3HuWB07EPqT1WsW0lr9Of5lUPonjG9eiqE1XiJXTqzXUZQt5JorfPwCO1MioZA_Zro',
    title: 'Highland Retreat',
    price: '$620,000',
    address: '789 Mountain Rd, Bend',
    beds: 2,
    baths: 2,
    sqft: '98m²',
    type: 'FOR SALE' as const
  },
  {
    id: '4',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGq4Phm0uDzCnjHAsnWpYTBVpOds_M6iOsJuRQQA5eUZHkztGgtc7eh_OE6wBeyW1-iZh7yyhROnvvmqkAZ9tyAWFGXk0FG52zU4kZ_EDLA0U0cRszy7byNXTeWe0_hS53SYmtCTEV8Y1AM-WxiIC38UMa15QwFDjXtCGQOxoh35K0Ol_70vfsxm0VqDbaWkr8tcEbLTLy0NXH_GcpGK4lAXizgxYOIlFWGyau-4OIfPZRpjCBDbz_qu3VlN201UUJGiuM9ajVd-U',
    title: 'Sea View Penthouse',
    price: '$4,500',
    address: '321 Ocean Dr, Miami',
    beds: 3,
    baths: 3,
    sqft: '180m²',
    type: 'FOR RENT' as const,
    isRental: true
  }
]

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <Hero />
      <section className="mb-16">
        <CategoryFilter />
      </section>

      <section className="mb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-light text-nordic-dark dark:text-white">Featured Collections</h2>
            <p className="text-nordic-muted mt-1 text-sm">Curated properties for the discerning eye.</p>
          </div>
          <Button variant="ghost" className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:text-mosque/70 transition-colors">
            View all <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProperties.map((prop) => (
            <FeaturedCard key={prop.id} {...prop} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-light text-nordic-dark dark:text-white">New in Market</h2>
            <p className="text-nordic-muted mt-1 text-sm">Fresh opportunities added this week.</p>
          </div>
          <div className="hidden md:flex bg-muted p-1 rounded-lg">
            <Button size="sm" variant="default" className="shadow-sm">All</Button>
            <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground">Buy</Button>
            <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground">Rent</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recentProperties.map((prop) => (
            <PropertyCard key={prop.id} {...prop} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" className="px-8 py-3 h-auto border-border hover:border-primary hover:text-primary transition-all">
            Load more properties
          </Button>
        </div>
      </section>
    </main>
  )
}
