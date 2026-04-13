import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, MapPin, Bed, ShowerHead, Square, MessageSquare } from "lucide-react"
import { createVisitSchedule } from "@/lib/actions"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function ScheduleVisitPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const session = await auth()
  
  if (!session?.user) {
    // Proteger la ruta forzando login mediante servidor si no está logeado
    redirect("/login")
  }

  return (
    <main className="flex-grow flex flex-col items-center py-8 px-4 md:px-8 bg-background">
      <div className="w-full max-w-7xl mb-6">
        <Link href={`/properties/${resolvedParams.id}`} className="flex items-center gap-2 group text-muted-foreground hover:text-primary transition-colors w-fit">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to property details</span>
        </Link>
      </div>

      <div className="w-full max-w-6xl bg-card rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-border">
        
        {/* Left: Property Insight Panel */}
        <div className="w-full md:w-5/12 bg-muted/20 p-6 md:p-8 lg:p-10 flex flex-col gap-6">
          <div className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md aspect-[4/3]">
             <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfvG-i1KZzedVz-g45_cSnQZTN6AAynCK2CgpZ3l5DcgzTHztgy6JLYA8YAYH5ZN3R0dygJ4-pGit5nKdcd6pZYP9v8XYWGUzAcMG8L8JmSOBneI6yT6R_rTsn1My_Xw71nG09GQDtWVnXu9yOTUJHc1DMTrami3fIfCePjCoPKWtid6DzYrZ7_iu2z_GGW4QHCRZoAVqmAQ7CA2DUkCLlf-3DgQR4jB-saRAv17qKViJ3UpaDAw3g-5YDJdWErV2Ykp4HRl94_-A" alt="Villa" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
             <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase text-primary">For Sale</div>
          </div>
          <div className="space-y-4 z-10">
            <div>
              <h2 className="text-2xl font-bold text-foreground leading-tight">Modern Villa in Beverly Hills</h2>
              <p className="text-muted-foreground mt-1 flex items-center gap-1 text-sm"><MapPin className="w-4 h-4" /> 1284 Sunset Blvd, CA</p>
            </div>
            <div className="flex items-center justify-between py-4 border-y border-border">
               <div className="flex flex-col"><span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Price</span><span className="text-xl font-bold text-primary">$4,500,000</span></div>
               <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex flex-col items-center"><Bed className="w-4 h-4"/><span className="text-xs font-medium">4 Beds</span></div>
                  <div className="w-px h-8 bg-border"></div>
                  <div className="flex flex-col items-center"><ShowerHead className="w-4 h-4"/><span className="text-xs font-medium">3 Baths</span></div>
               </div>
            </div>
          </div>
        </div>

        {/* Right: Booking Form handled by Server Action */}
        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Schedule a Viewing</h1>
            <p className="text-muted-foreground mb-8">Choose a date and time to tour the property in person.</p>
            
            <form action={createVisitSchedule} className="flex flex-col gap-8 h-full">
               <input type="hidden" name="propertyId" value={resolvedParams.id} />
               
               {/* Simplified date picker mock using hidden inputs for standard submission */}
               <div>
                  <h3 className="text-sm font-semibold text-foreground uppercase mb-4">Date Selection</h3>
                  <select name="date" required className="w-full p-3 rounded-lg border border-border bg-background text-foreground" defaultValue="2023-10-08">
                     <option value="2023-10-07">October 7, 2023</option>
                     <option value="2023-10-08">October 8, 2023</option>
                     <option value="2023-10-09">October 9, 2023</option>
                  </select>
               </div>

               <div>
                 <h3 className="text-sm font-semibold text-foreground uppercase mb-4">Available Times</h3>
                 <select name="time" required className="w-full p-3 rounded-lg border border-border bg-background text-foreground" defaultValue="10:00 AM">
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                 </select>
               </div>

               <div>
                  <label className="block text-sm font-semibold text-foreground uppercase mb-2">Message for the agent</label>
                  <textarea name="message" rows={3} className="w-full rounded-lg border-border bg-background text-foreground p-3" placeholder="Any specific questions?"></textarea>
               </div>

               <div className="pt-6 border-t border-border mt-auto flex items-center justify-end gap-4">
                  <Link href={`/properties/${resolvedParams.id}`} className="text-muted-foreground hover:text-foreground font-medium px-4 py-2 transition-colors">Cancel</Link>
                  <button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-lg shadow-lg flex items-center gap-2">
                     Confirm Visit
                  </button>
               </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}
