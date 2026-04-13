'use client'

import * as React from 'react'
import Link from 'next/link'
import { Building2, Search, Bell, Menu, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'
import { Button, buttonVariants } from '@/components/ui/button'
import { signOut } from 'next-auth/react'
import type { Session } from 'next-auth'

const navLinks = [
  { title: 'Buy', href: '#' },
  { title: 'Rent', href: '#' },
  { title: 'Sell', href: '#' },
  { title: 'Saved Homes', href: '#' },
]

export default function Navbar({ session }: { session: Session | null }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="h-5 w-5" />
          </div>
          <span className="text-xl font-semibold tracking-tight">LuxeEstate</span>
        </div>

        <div className="hidden md:flex">
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="text-nordic-muted hover:text-foreground font-medium text-sm hover:border-b-2 hover:border-border px-1 py-1 transition-all"
            >
              {link.title}
            </Link>
          ))}
        </div>
        </div>

        <div className="flex items-center space-x-2 md:space-x-6">
          <Button variant="ghost" size="icon" data-testid="search-icon">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          <div className="relative">
            <Button variant="ghost" size="icon" data-testid="notifications-icon">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notifications</span>
            </Button>
            <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-destructive border-2 border-background" />
          </div>
          <div className="h-8 w-px bg-border hidden md:block" />
          
          {/* Desktop Auth State */}
          {session?.user ? (
            <div className="hidden sm:flex items-center gap-4">
              <span className="font-medium text-sm text-foreground">
                {session.user.name || "Usuario"}
              </span>
              <Button variant="ghost" size="icon" className="group rounded-full shadow-sm hover:text-destructive" onClick={() => signOut()} title="Cerrar Sesión">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Link href="/login" className={cn(buttonVariants({ variant: "default" }), "hidden sm:inline-flex rounded-lg shadow-sm")}>
              Iniciar Sesión
            </Link>
          )}

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div data-testid="mobile-menu" className="md:hidden border-t bg-background px-4 py-2 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-accent"
            >
              {link.title}
            </Link>
          ))}
          
          {/* Mobile Auth State */}
          <div className="pt-2 mt-2 border-t border-border/50">
            {session?.user ? (
              <div className="flex items-center justify-between mt-2 px-2">
                <span className="font-medium text-sm text-foreground">
                  {session.user.name || "Usuario"}
                </span>
                <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => signOut()}>
                  <LogOut className="h-4 w-4 mr-2" /> Cerrar Sesión
                </Button>
              </div>
            ) : (
              <Link href="/login" className={cn(buttonVariants({ variant: "default" }), "w-full justify-center mt-2")}>
                Iniciar Sesión
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
