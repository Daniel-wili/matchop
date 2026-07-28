"use client"

import Link from "next/link"
import { Button } from "../ui/button"
import { useRouter } from "next/navigation"
import { User, UserCircle } from "lucide-react"

const navLinks = [
    {
        id: 1,
        name: 'accueil',
        url: '/'
    },
    {
        id: 2,
        name: 'à propos',
        url: '/about'
    },
    {
        id: 3,
        name: 'la carte',
        url: '/menu'
    },
    {
        id: 4,
        name: 'contact',
        url: '/contact'
    }
]

export default function PublicNavbar() {
    const router = useRouter()

    return (
        <nav className="w-full px-5 fixed top-0 right-0 left-0 backdrop-blur-md bg-abyss/80 z-50">
            <div className="w-full flex py-3 px-5 items-center justify-between gap-10">
                {/* logo */}
                <Link href='/'>
                    <div className="overflow-hidden rounded-2xl flex items-center gap-3 w-full">
                        <div className="w-20 h-20 hidden lg:block">
                            <img src="/logo.png" alt="logo Matchop" className="object-cover w-full" />
                        </div>
                        <div className="w-40 h-10 overflow-hidden lg:hidden">
                            <img src="/name.png" alt="logo Matchop" className="object-cover w-full" />
                        </div>
                    </div>
                </Link>

                {/* liens */}
                <div className="w-full hidden lg:flex gap-10 items-center justify-center">
                    {
                        navLinks.map((nav) => (
                            <Link
                                href={nav.url}
                                key={nav.id}
                                className="text-orange-500 font-semibold text-md capitalize hover:text-slate-50 transition-colors duration-300"
                            >
                                {nav.name}
                            </Link>
                        ))
                    }
                </div>
                
                {/* cta */}
                <div className="lg:flex hidden items-center justify-center gap-4">
                    <Button
                        onClick={() => router.push('/login')}
                        className='px-5 py-3 bg-orange-200 hover:bg-orange-600 transition-colors duration-300 text-slate-900 hover:text-orange-50 font-semibold'
                    >
                        <UserCircle/> Connexion
                    </Button>
                    <Button
                        onClick={() => router.push('/register')}
                        className='px-5 py-3 bg-slate-500 hover:bg-orange-900 transition-colors duration-300 font-semibold'
                    >
                        <User/> Inscription
                    </Button>
                </div>
            </div>
        </nav>
    )
}
