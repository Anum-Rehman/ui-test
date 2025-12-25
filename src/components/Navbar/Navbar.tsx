'use client'

import Link from 'next/link'
// import { ShoppingCart, User, LogOut, Mail } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const pathname = usePathname()
  const router = useRouter()
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load user from localStorage
    const loadUser = () => {
      const savedUser = localStorage.getItem('user')
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser))
        } catch (error) {
          console.error('Failed to parse user data:', error)
        }
      } else {
        setUser(null)
      }
    }

    loadUser()

    // Listen for storage changes (login/logout events)
    window.addEventListener('storage', loadUser)
    return () => window.removeEventListener('storage', loadUser)
  }, [])

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('refreshToken')
    setUser(null)
    setIsProfileOpen(false)
    router.push('/')
  }

  const isActive = (path: string) => {
    return pathname === path ? 'text-[#FFD700]' : 'text-white hover:text-primary'
  }

  const navLinks = [
    {title: 'How it works', link: '#'},
    {title: 'All apps', link: '#'},
    {title: 'Pricing', link: '#'},
    {title: 'For Teams', link: '#'},
    {title: 'Blog', link: '#'},
    {title: 'Podcast', link: '#'},
  ]

  return (
    <nav className="bg-[#232328] sticky top-0 z-50">
      <div className="w-full mx-auto px-8">
        <div className="flex items-center justify-between h-20 w-full">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <Image src="/setapp-logo.svg.png" alt="Logo" width={48} height={48} className="h-12 w-12 object-contain" priority />
            </Link>
          </div>
          <div className="hidden md:flex flex-1 text-[14px] justify-end items-center space-x-8">
            {navLinks.map((item, index) => (
              <Link href={item.link} className="text-white hover:text-[#FFD700] transition-colors" key={`${item.title}-${index}`}>{item.title}</Link>
            ))}
            {/* <div className="border-l border-l-[#E5E5E5] h-full"></div> */}
            <div className="border-l border-l-[#E5E5E5] h-[-webkit-fill-available]"></div>
            <img src="/en.svg.png" alt="Jason Staczek" />
            <Link href="#" className="text-white hover:text-[#FFD700] transition-colors font-medium">Sign In</Link>
            <Link href="#" className=" text-white px-6 py-1 border-white border-1 rounded font-medium hover:bg-yellow-400 transition-all duration-300">Try free</Link>        
          </div>
        </div>       
      </div>
    </nav>
  );
}