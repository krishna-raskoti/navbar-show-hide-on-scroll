"use client";

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { BiX } from 'react-icons/bi';
import { RiMenu3Line } from "react-icons/ri";

const Navbar = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathName = usePathname();

    useEffect(() => {
        let lastScrollY = window.scrollY;
        const controllNavbar = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
            lastScrollY = currentScrollY;
        }
        window.addEventListener("scroll", controllNavbar);
        return () => window.removeEventListener("scroll", controllNavbar);
    }, [])

    const navLinks = [
        {
            name: 'Home',
            href: '/'
        },
        {
            name: 'About',
            href: '/about'
        },
        {
            name: 'Services',
            href: '/services'
        },
        {
            name: 'Contact',
            href: '/contact'
        }
    ]

  return (
    <nav className={`fixed w-full bg-white shadow-md transition-transform duration-300 z-50 ${isVisible ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
                <div className="flex items-center">
                    <Link href="/" />
                    <Image src="/images/logo-krishnarm.png" alt="krishnarm.com.np" width={150} height={90} />
                </div>
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link, index) => (
                        <Link
                            key={index}
                            href={link.href}
                            className={`text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-md font-semibold transition-colors ${
                                pathName === link.href ? "text-blue-600" : ""
                            }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
                <div className="md:hidden flex items-center">
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className='inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500'>
                        {!isMobileMenuOpen ? (
                            <RiMenu3Line className='text-3xl' />
                        ) : (
                            <BiX className='text-3xl' />
                        )}
                    </button>
                </div>
                
            </div>

            <div className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {navLinks.map((link, index) => (
                    <Link
                        key={index}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block px-3 py-2 rounded-md text-base font-medium ${
                            pathName === link.href ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 "
                        }`}
                    >
                        {link.name}
                    </Link>
                ))}
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar