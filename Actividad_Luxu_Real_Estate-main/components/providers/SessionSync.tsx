'use client'

import * as React from 'react'

export function SessionSync({ isAuthenticated, user }: { isAuthenticated: boolean; user?: any }) {
  React.useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('isLoggedIn', 'true')
      if (user) {
        localStorage.setItem('userData', JSON.stringify(user))
      }
    } else {
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('userData')
    }
  }, [isAuthenticated, user])

  return null
}
