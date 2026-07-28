"use client"

import Boissons from "@/components/menu/Boissons";
import Dessert from "@/components/menu/Dessert";
import Enter from "@/components/menu/Enter";
import Menu from "@/components/menu/Menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { ArrowRight, Book, CalendarCheck, ChefHat, HeartHandshake, Leaf, ShieldCheck, Star, StarHalf, StarOff, Truck, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const bestDish = [
    {
        id: 1,
        name: 'Salade de fruits',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.',
        price: '1500',
        img: '/entree/des-4.jpg',
        note: <Star/>,
        ratting: '4.5'
    },
    {
        id: 2,
        name: 'Accras de morue',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.',
        price: '700',
        img: '/entree/accras-de-morue.jpg',
        note: <Star/>,
        ratting: '4.7'
    },
    {
        id: 3,
        name: 'Salad Cesar',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.',
        price: '1000',
        img: '/entree/salade-cesar.jpg',
        note: <Star/>,
        ratting: '4.7'
    },
    {
        id: 4,
        name: 'Schawarma',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.',
        price: '1000',
        img: '/plats/plat-5.png',
        note: <Star/>,
        ratting: '4.8'
    },
    {
        id: 5,
        name: 'Bugger',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.',
        price: '800',
        img: '/plats/plat-7.png',
        note: <Star/>,
        ratting: '4.8'
    },
    {
        id: 6,
        name: 'Gateau chocolat fraise',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.',
        price: '1050',
        img: '/desserts/des-5.png',
        note: <Star/>,
        ratting: '4.8'
    },
    {
        id: 7,
        name: 'Moulant',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.',
        price: '700',
        img: '/desserts/des-6.png',
        note: <Star/>,
        ratting: '4.4'
    },
    {
        id: 8,
        name: 'Glace au chocolat',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.',
        price: '500',
        img: '/desserts/des-2.png',
        note: <Star/>,
        ratting: '4.6'
    },
]

const temoignage = [
    {
        id: 1,
        img: '/pp.jpg',
        name: 'Sara',
        note: <Star/>,
        com: 'kipjijijiojmijilnjljiuhui jauhofoijijio jnuohaojijol'
    },
    {
        id: 2,
        img: '/pp.jpg',
        name: 'Sara',
        note: <Star/>,
        com: 'kipjijijiojmijilnjljiuhui jauhofoijijio jnuohaojijol'
    },
    {
        id: 3,
        img: '/pp.jpg',
        name: 'Sara',
        note: <Star/>,
        com: 'kipjijijiojmijilnjljiuhui jauhofoijijio jnuohaojijol'
    },
    {
        id: 4,
        img: '/pp.jpg',
        name: 'Sara',
        note: <Star/>,
        com: 'kipjijijiojmijilnjljiuhui jauhofoijijio jnuohaojijol'
    },
    {
        id: 5,
        img: '/pp.jpg',
        name: 'Sara',
        note: <Star/>,
        com: 'kipjijijiojmijilnjljiuhui jauhofoijijio jnuohaojijol'
    },
    {
        id: 6,
        img: '/pp.jpg',
        name: 'Sara',
        note: <Star/>,
        com: 'kipjijijiojmijilnjljiuhui jauhofoijijio jnuohaojijol'
    },
]

const pkw = [
    {
        id: 1,
        name: 'Produits Frais',
        desc: 'Ingrédients sélectioneés quotidiennement',
        icon: <Leaf/>
    },
    {
        id: 2,
        name: 'Cuisine maison',
        desc: 'Préparée avec passion',
        icon: <ChefHat/>
    },
    {
        id: 3,
        name: 'Livraison rapide',
        desc: 'Livrée rapidement chez vous',
        icon: <Truck/>
    },
    {
        id: 4,
        name: 'Réservation simple',
        desc: 'Réservez en quelques clics',
        icon: <CalendarCheck/>
    },
    {
        id: 5,
        name: 'Paiement sécurisé',
        desc: 'Paiement simple et sécurisé',
        icon: <ShieldCheck/>
    },
    {
        id: 6,
        name: 'Service chaleureux',
        desc: 'Accueil chaleureux et attentionné',
        icon: <HeartHandshake/>
    },
]

export default function PublicPage() {
    const router = useRouter()

    return (
        <main className='w-full'>
            <section className="w-full min-h-screen">
                <div className="w-full">
                    <Image
                        src='/hero-2.png'
                        alt="une image de couverture de Matchop"
                        fill
                        className="object-cover w-full h-screen"
                    />
                </div>
                <div className="w-full h-screen absolute bg-black/50 top-0"/>

                <div className="absolute top-0 lg:bottom-0 px-10 pt-20 lg:pt-30 pb-10 flex flex-col gap-5 lg:gap-10">
                    <h1 className="text-white font-bold text-5xl lg:text-7xl">Bienvenue chez nous.</h1>
                    <h3 className="text-3xl lg:text-5xl text-white">Votre prochaine expérience <br /> culinaire commence ici.</h3>
                    <p className="text-white lg:text-2xl">
                        Découvrez une cuisine préparée avec passion, des saveurs authentiques et un service attentionné. <br /> 
                        Que vous souhaitiez déjeuner, diner ou simplement partager un moment, 
                        nous sommes heureux <br /> de vous accueillir et de vous faire vivre une expérience culinaire mémorable.
                    </p>
                    <div className="flex-col sm:flex-row flex gap-5">
                        <Button
                            onClick={() => router.push('')}
                            className='px-5 py-3 h-10 bg-orange-500 text-white font-semibold hover:bg-orange-300 transition-colors duration-300'
                        >
                            Découvrir le menu <Book/>
                        </Button>
                        <Button
                            onClick={() => router.push('')}
                            className='bg-transparent border h-10 border-orange-500 hover:bg-orange-500 font-semibold text-white px-5 py-3'
                        >
                            Réserver un table <User/>
                        </Button>
                    </div>
                </div>
            </section>

            {/* section des specialites */}
            <section className="w-full min-h-10 py-24">
                <div className="max-w-7xl w-full relative mx-auto space-y-10">
                    <h2 className="text-center text-orange-500 text-3xl font-semibold">Nos spécialités</h2>
                    <div className="w-full px-10 space-y-5">
                        <div className="w-full flex justify-between items-center">
                            <h3 className="text-slate-900 text-2xl">En entrée</h3>
                            <Link href='/menu' className="flex gap-1 shrink-0 items-center">
                                <span className="text-slate-400 text-sm">En savoir plus</span> <ArrowRight className="w-3 h-3 text-slate-400"/>
                            </Link>
                        </div>
                        <Enter/>
                    </div>

                    <div className="w-full px-10 space-y-5">
                        <div className="w-full flex justify-between items-center">
                            <h3 className="text-slate-900 text-2xl">Comme plats</h3>
                            <Link href='/menu' className="flex gap-1 shrink-0 items-center">
                                <span className="text-slate-400 text-sm">En savoir plus</span> <ArrowRight className="w-3 h-3 text-slate-400"/>
                            </Link>
                        </div>
                        <Menu/>
                    </div>

                    <div className="w-full px-10 space-y-5">
                        <div className="w-full flex justify-between items-center">
                            <h3 className="text-slate-900 text-2xl">Comme dessert</h3>
                            <Link href='/menu' className="flex gap-1 shrink-0 items-center">
                                <span className="text-slate-400 text-sm">En savoir plus</span> <ArrowRight className="w-3 h-3 text-slate-400"/>
                            </Link>
                        </div>
                        <Dessert/>
                    </div>

                    {/* <div className="w-full px-10 space-y-5">
                        <div className="w-full flex justify-between items-center">
                            <h3 className="text-slate-900 text-2xl">En bosisson</h3>
                            <Link href='/menu' className="flex gap-1 shrink-0 items-center">
                                <span className="text-slate-400 text-sm">En savoir plus</span> <ArrowRight className="w-3 h-3 text-slate-400"/>
                            </Link>
                        </div>
                        <Boissons/>
                    </div> */}
                </div>
            </section>

            {/* sectiondes plats les plus apprecies */}
            <section className="w-full min-h-10 py-24">
                <div className="w-full px-10 relative max-w-7xl mx-auto space-y-10">
                    <h2 className="text-center text-orange-500 text-3xl font-semibold">Nos plats les plus appréciés</h2>
                    <Carousel
                        opts={{
                            align: 'start',
                            loop: true
                        }}
                        className="w-full"
                    >
                        <CarouselContent>
                            {
                                bestDish.map((dish) => (
                                    <CarouselItem
                                    key={dish.id}
                                    className="basis-[85%] sm:basis-[45%] lg:basis-[30%]"
                                    >
                                        <Card>
                                            <img 
                                                src={dish.img} 
                                                alt={dish.name}
                                                className="object-cover aspect-video" 
                                            />
                                            <CardHeader>
                                                <CardTitle>{dish.name}</CardTitle>
                                                <CardDescription>{dish.desc}</CardDescription>
                                                <CardAction>
                                                    <Badge variant='outline' className="bg-emerald-500 text-white font-semibold">
                                                        {dish.price} FCFA
                                                    </Badge>
                                                </CardAction>
                                            </CardHeader>
                                            <CardContent className="flex items-center gap-1">
                                                {dish.note} {dish.ratting}
                                            </CardContent>
                                        </Card>
                                    </CarouselItem>
                                ))
                            }
                        </CarouselContent>
                    </Carousel>
                    <div className="flex items-center justify-center">
                        <Button
                            onClick={() => router.push('/contact')}
                            className='h-10 px-5 py-4 bg-orange-400 hover:bg-orange-200 hover:text-slate-500 transition-all duration-300 font-semibold'
                        >
                            Commander
                        </Button>
                    </div>
                </div>
            </section>

            {/* section justificative */}
            <section className="w-full min-h-10 py-24 bg-orange-100">
                <div className="w-full px-10 relative mx-auto max-w-7xl space-y-10">
                    <h2 className="text-center text-orange-500 text-3xl font-semibold">Pourquoi nous choisir ?</h2>
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {
                            pkw.map((p) => (
                                <div
                                    key={p.id}
                                    className="w-full px-10 py-5 hover:-translate-y-5 duration-500 rounded-2xl flex gap-5 items-center bg-slate-50"
                                >
                                    <div className='bg-orange-200 text-emerald-600 p-3 rounded-full'>
                                        {p.icon}
                                    </div>
                                    <div className='flex flex-col gap-1 w-full'>
                                        <h3 className='text-sm font-semibold'>{p.name}</h3>
                                        <p className='text-slate-500 text-sm'>{p.desc}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>

                    <h2 className="text-center text-orange-500 text-3xl font-semibold">Notre restaurant</h2>
                    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <div className="w-full rounded-2xl overflow-hidden">
                            <img src="/img-4.png" alt="matchop" className="object-cover" />
                        </div>
                        <div className="w-full space-y-5">
                            <h4 className="text-slate-500 text-xl font-semibold">Lorem, ipsum dolor.</h4>
                            <p className="text-justify text-md">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem repellat nemo accusamus 
                                cumque debitis placeat, sed neque, ut quaerat explicabo aspernatur minima similique fugit ex 
                                veritatis voluptates repudiandae optio. Porro?
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod doloribus nisi soluta? Ea fuga porro 
                                iure dignissimos consequatur, reprehenderit eaque eos, rem, corporis nisi optio nostrum eum nulla aperiam 
                                numquam est quam commodi natus quisquam magnam quidem? Distinctio ad soluta eaque quia praesentium, quidem 
                                animi ab suscipit repudiandae labore, magnam veritatis dignissimos. Quod ratione, sit quaerat atque libero 
                                labore nemo necessitatibus modi rerum nam minus quibusdam suscipit accusantium omnis magni officiis corporis 
                                nihil molestias? Itaque ab odio vitae, recusandae aut impedit voluptates commodi adipisci esse debitis similique 
                                ducimus harum eius ea amet deserunt eligendi? Exercitationem eos ipsum magnam quos doloremque minima, minus et 
                                culpa debitis, nobis quia magni eligendi sed eaque nemo distinctio soluta? Ipsum assumenda quo facere fugiat 
                                dicta!
                            </p>
                        </div>
                    </div>

                    <h2 className="text-center text-orange-500 text-3xl font-semibold">Ce que disent nos clients</h2>
                    <Carousel
                        opts={{
                            align: 'start',
                            loop: true
                        }}
                        className="w-full"
                    >
                        <CarouselContent>
                            {
                                temoignage.map((t) => (
                                    <CarouselItem
                                        key={t.id}
                                        className="basis-[85%] sm:basis-[40%] lg:basis-[30%]"
                                    >
                                        <Card className="bg-slate-100">
                                            <div className="px-5 py-3 flex flex-col gap-2 items-center">
                                                <div className="text-justify px-1 text-slate-700">
                                                    <p>{t.com}</p>
                                                </div>
                                                <div className="flex justify-between items-center gap-10">
                                                    <div className="flex gap-2">
                                                        <div className="w-10 h-10 rounded-full overflow-hidden">
                                                            <img src={t.img} alt={t.name} className="object-cover" />
                                                        </div>
                                                        <div className="flex flex-col ">
                                                            <h3 className="font-semibold">{t.name}</h3>
                                                            {/* <span className="text-slate-500 text-sm">{com.ville}</span> */}
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-1">
                                                        {t.note} {t.note} {t.note} {t.note} {t.note}
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    </CarouselItem>
                                ))
                            }
                        </CarouselContent>
                    </Carousel>
                </div>
            </section>

            {/* contact */}
            {/* <section className="w-full min-h-10 py-24 bg-slate-100">
                <div className="w-full max-w-7xl relative mx-auto space-y-10">
                    <h2 className="text-center text-orange-500 text-3xl">Réserver une table</h2>
                    <div className="w-full"></div>
                </div>
            </section> */}
        </main>
    )
}
