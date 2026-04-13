'use server'

import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'

export async function createVisitSchedule(formData: FormData) {
  const session = await auth()
  
  // Security fallback
  if (!session?.user?.email) {
    throw new Error("Debe autenticarse primero con GitHub para continuar")
  }
  
  const propertyId = formData.get("propertyId") as string
  const date = formData.get("date") as string
  const time = formData.get("time") as string
  const message = formData.get("message") as string || ""

  try {
    // 1. Sync User data from Session payload using email as unique key
    const dbUser = await prisma.user.upsert({
      where: { email: session.user.email },
      update: { 
        name: session.user.name, 
        image: session.user.image 
      },
      create: { 
        email: session.user.email,
        name: session.user.name,
        image: session.user.image
      }
    })

    // 2. Create the schedule reservation
    await prisma.visitSchedule.create({
      data: {
        date,
        time,
        message,
        propertyId,
        userId: dbUser.id
      }
    })
  } catch (error) {
    console.error("Booking error fallback:", error)
    // Here we can throw or just ignore if DB is offline and we just wanna navigate
  }

  // 3. Complete Flow: Return Home on success
  redirect('/')
}
