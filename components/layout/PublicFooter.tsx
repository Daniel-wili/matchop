'use client'

import Link from "next/link";
import { Separator } from "../ui/separator";
import { Calendar, Mail, MapPin, Phone, Timeline, Watch } from "lucide-react";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

const socialLinks = [
    {
        id: 1,
        name: 'facebook',
        url: '',
        icon: '/facebook.webp'
    },
    {
        id: 2,
        name: 'linkedin',
        url: '',
        icon: '/linkedin.webp'
    },
    {
        id: 3,
        name: 'tictok',
        url: '',
        icon: '/tictok.webp'
    },
    {
        id: 4,
        name: 'instagram',
        url: '',
        icon: '/instagram.webp'
    },
]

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
        name: 'menu',
        url: '/menu'
    },
    {
        id: 4,
        name: 'Résevation',
        url: '/contact'
    },
    {
        id: 5,
        name: 'galerie',
        url: '/about'
    },
    // {
    //     id: 6,
    //     name: 'blog',
    //     url: ''
    // },
    {
        id: 7,
        name: 'contact',
        url: '/contact'
    }
]

export default function PublicFooter() {
    const router = useRouter()
    const message = encodeURIComponent("Bonjour/Bonsoir. Je vous contacte depuis Matchop. j'aimerais que nous discutions d'un projet.")

    return (
        <footer className="w-full min-h-10 pt-10 pb-5 bg-orange-950 text-white text-md">
            <div className="w-full max-w-7xl relative mx-auto px-10 space-y-5">
                <div className="w-full grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-10">
                    {/* logo et texte */}
                    <div className="w-full flex flex-col gap-5 items-center">
                        <img src="/name.png" alt="logo matchop" className="rounded-md" />
                        <p className="text-justify">
                            Cuisine savoureuse, service attentionné et moments mémorables.
                        </p>
                        <div className="flex gap-3 items-center">
                            {socialLinks.map((item) => (
                                <a 
                                    href={item.url}
                                    key={item.id}
                                    target="_blank"
                                >
                                    <img 
                                        src={item.icon}
                                        alt={item.name}
                                        className="w-10 h-10 border-sky-200 border-2 p-2 rounded-full duration-300 transition-all hover:-translate-y-1"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* navigation */}
                    <div className="w-full flex flex-col gap-5">
                        <h3 className="text-xl font-semibold">Navigation</h3>
                        <ul>
                            {
                                navLinks.map((link) => (
                                    <li key={link.id}>
                                        <Link href={link.url} className="capitalize">{link.name}</Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>

                    {/* infos */}
                    <div className="w-full flex flex-col gap-5">
                        <h3 className="text-md font-semibold">Informations</h3>
                        <ul className="space-y-3">
                            <li className="flex gap-3">
                                <MapPin/> Ngaoundere, Cameroun
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone/> <Link href='tel:237687576832' target="_blanc">+237 687 576 832</Link>
                            </li>
                            <li className="flex gap-3 items-center">
                                <img src="/whatsapp.webp" alt="matchop" className="w-7 h-7 rounded-full" />
                                <Link href={`
                                        https://wa.me/237687576832?text=${message}`
                                    }
                                    target="_blank"
                                >
                                    Discuton sur whatsapp
                                </Link>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Mail/>
                                <Link 
                                    href='mailto:https://danielwilfriediroume302@gmail.com'
                                    target="_blank"
                                >
                                    danielwilfriediroume302@gmail.com
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* horaires */}
                    <div className="w-full flex flex-col gap-5">
                        <h3 className="text-xl font-semibold">Horaires</h3>
                        <ul>
                            <li className="flex gap-2 items-center">
                                <Calendar/> Lundi - Samedi : <br />Ouvert de 08h à 22h
                            </li>
                            <li className="flex gap-2 items-center">
                                <Calendar/> Dimanche : <br />Ouvert de 08h à 17h
                            </li>
                        </ul>
                    </div>

                    {/* autre */}
                    <div className="w-full flex flex-col gap-5">
                        <h3 className="text-xl font-semibold">Appréciation</h3>
                        <p className="text-justify">
                            Vous avez une préoccupation, une suggestion, un apport quelconque ?
                        </p>
                        <Button
                            onClick={() => router.push('/contact')}
                            className='text-white font-semibold px-5 py-3 bg-orange-500 hover:bg-slate-400 transition-all duration-500'
                        >
                            Contactez nous
                        </Button>
                    </div>
                </div>
                <Separator/>
                <p className="text-center text-sm">
                    &copy; {new Date().getFullYear()} Développer par 
                    <Link href='https://github.com/daniel-wili' target="_blanc" className="text-orange-500 italic"> Daniel Iroume. </Link> 
                    Tous droits réservés.
                </p>
            </div>
        </footer>
    )
}
