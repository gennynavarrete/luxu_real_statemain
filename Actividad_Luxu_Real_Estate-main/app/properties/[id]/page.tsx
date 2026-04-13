import Image from "next/image"
import Link from "next/link"
import { MapPin, BedDouble, Bath, Square, Heart, Grid, Star, MessageCircle, Phone, CalendarCheck, Mail } from "lucide-react"

export default async function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  // Here we would normally query Prisma:
  // const property = await prisma.property.findUnique({ where: { id: resolvedParams.id }, include: { agent: true }})
  
  // Dummy Fallback exactly mimicking PRD HTML for rapid Next.js display:
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        
        {/* Left Column: Gallery */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm group">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjNDU9iE4zwPuWeg-CjIrLI-87GF24_LgOggcXT0vmUYfMx2q1dJAheiqWqVN-39uiwyLKEfP18FsG1vtUyAPX902OhGEfM4clcQiDsJW7MBbc_BoMtZXtqIeFKIfkHnkIPwmFbQg8Eaan6ULV99T8AUVUuKsro0HoTMrIaxw5pp1uSuQlF8X5Dait4US1W4vmyZnVioXbFnCoaOOZ0LPorb0rVGAIQd9reWcpqq27C0oO4ltnsCTHIcjIm0xp-2qVbRJSIZzWPv0" 
              alt="Main Exterior" 
              fill 
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">Premium</span>
              <span className="bg-white/90 backdrop-blur text-foreground text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">New</span>
            </div>
            <button className="absolute bottom-4 right-4 bg-background text-foreground hover:bg-muted px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2">
              <Grid className="w-4 h-4" /> View All Photos
            </button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto hide-scroll pb-2 snap-x">
            {/* Gallery Thumbnails */}
            {[
              "https://lh3.googleusercontent.com/aida-public/AB6AXuCvpJBMaiXUL25hHYwLa_0R6dPhLLM1EuhEt-AVtOy8qSnEi9IcA_RzD5s5ThawY3XG2qw8h4kPqvfP18EY1E5vgA8fs6v7RefCMJ1gY8Gt4uyXGJ85-lcIvL18v8Nlc-U-VOwn1h54yjjg4-KXHt1N5DfuTkQUBdldSELRZeJ6zuZ087NCJ7dDIDaXKJpPgulmd6JC6zD1-Kq00Sb4VXIhVR3IQ1Hd8S6xZkd17QvMHSNqbtKG849PRqHZX3nKLHEWYWWPvbL5_Gs",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuAbloTFAmeq6ugmfkwyqn3NMGn11PMk4FU0EIHRHvfYB8nw_-iH5TLps5ig3zipLPoKVZZKO8fOvEVJIwp3MQ9wrS4Dzhgw6ypUDhsycDc-YsboVBbRrXxKOYl-77zNHX9E4hynYyJfVVzXn7ldtURk3Ij3pHIMwqzfDdUxyhYaIJe5dRYa0JN5RpHbPNaV33TcM-IoYW11wNUCKkivtfgC3tk7hkKa3gue7ZTjLhR1ZOE_A1MvMZ3rgBxGDg-HFASH4YP6jI3rwMM",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuDRCEooMTK0GZV_7SdAorgeIN1pNz3R9YsLv-2pv39FOje7BUWCWPnKOSA1f6rlYcw7IoJ8NxUp4OU-MAk5_ucnykEtps56-kR6DtQ9JgLlCNyiuazO87fy-xCtXVNROT9kquBZ2JUvUtNGRwWiBaK1DnXOHSxp3ELHbLK8MNS-Ht3Gw8dXgNbya4bZiHZ7C-YnCJfwPjX25zrrQypfbiJsS8jjxFq3--uC264Zbhxp8XCsqDid3BIaJ8RdNMRze6lVvpg49N7Z0tI",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuBk_c2n3UBtDQJ-NNLPp9wHCUtPuJTKQi4jnndp2ZNKTRfxtmV85MELPvVecn7Ef74j23fC3l08ZwEbHr70k5C1eHlVG8Pj-K0GWve-DoShWQNa5VGFhBad_Vtlxlu_u22wpBT3475EVHpmhcfwY2FekfCxqUrc_fGSBlHLcKIZ8XsNyHpAPUqUD2n10H86tm9E1nexgYeFUXpLsgB-FRTtya2tTZZ8kTJ-i0Mv6kWLi-LJgvYuYsN2lB0jZi0Q7xxJe6O1M-vA9eg"
            ].map((src, i) => (
              <div key={i} className={`flex-none w-48 aspect-[4/3] relative rounded-lg overflow-hidden cursor-pointer snap-start transition-opacity ${i === 0 ? 'ring-2 ring-primary ring-offset-2 opacity-100' : 'opacity-70 hover:opacity-100'}`}>
                 <Image src={src} layout="fill" objectFit="cover" alt={`Thumb ${i}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Key Details & CTA */}
        <div className="lg:col-span-4 relative">
          <div className="sticky top-28 space-y-6">
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border">
              <div className="mb-4">
                <h1 className="text-4xl font-display font-light text-foreground mb-2">$1,250,000</h1>
                <p className="text-muted-foreground font-medium flex items-center gap-1">
                  <MapPin className="text-primary w-4 h-4" />
                  1234 Serenity Lane, Palo Alto, CA
                </p>
              </div>
              <div className="h-px bg-border my-6"></div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-14 h-14">
                   <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4TxUmdQRb2VMjuaNxLEwLorv_dgHzoET2_wL5toSvew6nhtziaR3DX-U69DBN7J74yO6oKokpw8tqEFutJf13MeXghCy7FwZuAxnoJel6FYcKeCRUVinpZtrNnkZvXd-MY5_2MAtRD7JP5BieHixfCaeAPW04jm-y-nvF3HIrwcZ_HRDk_MrNP5WiPV3u9zNrEgM-SQoWGh4xLVSV444aZAbVl03mjjsW5WBpIeodCyqJxprTDp6Q157D06VxcdUSCf-l9UKQT-w" fill className="rounded-full object-cover border-2 border-background shadow-sm" alt="Agent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Sarah Jenkins</h3>
                  <div className="flex items-center gap-1 text-xs text-primary font-medium">
                    <Star className="w-3.5 h-3.5 fill-primary" /> Top Rated Agent
                  </div>
                </div>
                <div className="ml-auto flex gap-2">
                  <button className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"><MessageCircle className="w-4 h-4" /></button>
                  <button className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"><Phone className="w-4 h-4" /></button>
                </div>
              </div>

              <div className="space-y-3">
                <Link href={`/properties/${resolvedParams.id}/schedule`} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 px-6 rounded-lg font-medium transition-all shadow-lg flex items-center justify-center gap-2 group">
                  <CalendarCheck className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Schedule Visit
                </Link>
                <button className="w-full bg-transparent border border-muted hover:border-primary text-foreground/80 hover:text-primary py-4 px-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Contact Agent
                </button>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="bg-card p-2 rounded-xl shadow-sm border border-border">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-muted">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAam7l6Iva-Ueed4N1BxrVb5SqFJUVl9pnGf_zDG5JYhZmJCe3hLYttkVA-Jg46VljNevhZK7LCxoMpRmKjS0pT1uk0x_WAT5FFVpphw6yGYjroXFGybUkSYCymind4Z7fzrdob5j_VR4DfhQL6Lej-gMQZCuLjZrOjYt0KN97oLy0gZVOIyV1o7woH1F8aOvLzpKUPzcof0KmZdYl7I1uq25G31zdQYTwnQCXvWAQ0Snu1uEKYLQZg4uV4OsqzeOtSu_KCt36ytmw" layout="fill" objectFit="cover" className="opacity-80" alt="Map" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-8 h-8 bg-primary rounded-full border-4 border-background shadow-lg animate-bounce flex items-center justify-center">
                     <MapPin className="text-white w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Lower Features Block */}
        <div className="lg:col-span-8 lg:row-start-2 -mt-8 space-y-8">
          <div className="bg-card p-8 rounded-xl shadow-sm border border-border">
            <h2 className="text-lg font-semibold mb-6 text-foreground">Property Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               <div className="flex flex-col items-center p-4 bg-muted/30 rounded-lg border border-border"><Square className="text-primary w-6 h-6 mb-2" /><span className="text-xl font-bold">3,200</span><span className="text-xs text-muted-foreground uppercase">Sqft</span></div>
               <div className="flex flex-col items-center p-4 bg-muted/30 rounded-lg border border-border"><BedDouble className="text-primary w-6 h-6 mb-2" /><span className="text-xl font-bold">4</span><span className="text-xs text-muted-foreground uppercase">Bedrooms</span></div>
               <div className="flex flex-col items-center p-4 bg-muted/30 rounded-lg border border-border"><Bath className="text-primary w-6 h-6 mb-2" /><span className="text-xl font-bold">3</span><span className="text-xs text-muted-foreground uppercase">Bathrooms</span></div>
               <div className="flex flex-col items-center p-4 bg-muted/30 rounded-lg border border-border"><MapPin className="text-primary w-6 h-6 mb-2" /><span className="text-xl font-bold">2</span><span className="text-xs text-muted-foreground uppercase">Garage</span></div>
            </div>
          </div>
          <div className="bg-card p-8 rounded-xl shadow-sm border border-border">
             <h2 className="text-lg font-semibold mb-4 text-foreground">About this home</h2>
             <p className="text-muted-foreground leading-relaxed">Experience modern luxury in this architecturally stunning home located in the heart of Palo Alto. Designed with an emphasis on indoor-outdoor living, the residence features floor-to-ceiling glass walls that flood the interiors with natural light.</p>
          </div>
        </div>
      </div>
    </main>
  )
}
