'use client'

import Contact from "@/components/order/contact";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent } from "@/components/ui/carousel";
import { ArrowRight, ChefHat, Clock3, HeartHandshake, Leaf, ShieldCheck, Sparkles, Star, Table, Truck } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const values = [
    {
        id: 1,
        name: 'Produits Frais',
        desc: 'Ingrédients sélectioneés quotidiennement.',
        icon: <Leaf/>
    },
    {
        id: 2,
        name: 'Cuisine maison',
        desc: 'Préparée avec passion.',
        icon: <ChefHat/>
    },
    {
        id: 3,
        name: 'Accueil chaleureux',
        desc: 'Chaque client est reçu avec le sourire.',
        icon: <HeartHandshake/>
    },
    {
        id: 4,
        name: 'Rapidité',
        desc: 'Une préparation et un service efficace.',
        icon: <Clock3/>
    },
    {
        id: 5,
        name: 'Qualité garantie',
        desc: 'Des standards élévés à chaque commande.',
        icon: <ShieldCheck/>
    },
    {
        id: 6,
        name: 'Excellence',
        desc: 'Nous cherchons toujours à nous. améliorer',
        icon: <Sparkles/>
    },
]

const kpi = [
    {
        id: 1,
        icon: '🍽️',
        qte: '10 000+',
        info: 'Repas servis'
    },
    {
        id: 2,
        icon: '😁',
        qte: '5 000+',
        info: 'Client satisfaits'
    },
    {
        id: 3,
        icon: <Star/>,
        qte: '4,9/5',
        info: 'De satisfaction'
    },
    {
        id: 4,
        icon: <Truck/>,
        qte: 'Livraison rapide',
        info: 'Chaque jour'
    },
]

const team = [
    {
        id: 1,
        nom: 'Marc-Antoine',
        img: '/cuisine-3.jpg',
        poste: 'Chef de Cuisine',
        desc: "Véritable chef d'orchestre, il insuffle sa passion pour la permaculture dans chaque création. Pour lui, la cuisine commence dans la terre avant de finir dans l'assiette."
    },
    {
        id: 2,
        nom: 'Hélène Doroze',
        img: '/cuisine-2.jpg',
        poste: 'Chef de Partie',
        desc: "Spécialiste des textures et des contrastes, Elena excelle dans l'art de marier les herbes sauvages aux produits nobles. Sa précision est le secret de notre régularité."
    },
    {
        id: 3,
        nom: 'Amandine',
        img: '/cuisine-3.jpg',
        poste: 'Cheffe Pâtissière',
        desc: "Architecte du sucre, elle crée des desserts botaniques d'une légèreté absolue. Ses créations sont une ode à la finesse et aux parfums de nos jardins."
    },
    {
        id: 4,
        nom: 'Stephie',
        img: '/serveur-1.jpg',
        poste: 'Maître d\'Hôtel',
        desc: "Gardien de l'élégance, Thomas veille à ce que chaque service soit une chorégraphie parfaite. Sa discrétion et son sens du détail font la renommée de notre accueil."
    },
    {
        id: 5,
        nom: 'Nicolas',
        img: '/serveur-2.png',
        poste: 'Sommelier',
        desc: "Curateur de notre cave, il déniche des vins vivants et des nectars rares. Sa mission : trouver l'accord parfait qui sublimera chaque bouchée de votre menu."
    },
    {
        id: 6,
        nom: 'Clara',
        img: '/serveur-3.jpg',
        poste: 'Chef de Rang',
        desc: "Rayonnante et attentive, Clara maîtrise l'art de l'anticipation. Elle connaît chaque histoire derrière nos plats et partage cette passion avec une élégance naturelle."
    },
]

const galeries = [

]

export default function AboutPage() {
    const router = useRouter()

    return (
        <main className="w-full">
            <section className="w-full h-screen">
                <div className="w-full">
                    <Image
                        src='/img-3.png'
                        alt="une image de couverture de Matchop"
                        fill
                        className="object-cover w-full h-screen"
                    />
                </div>
                <div className="w-full h-screen absolute backdrop-blur-sm bg-black/50 top-0"/>

                <div className="w-full absolute bottom-20 px-10 pb-5 mx-auto">
                    <div className="relative w-full space-y-10">
                        <h1 className="text-4xl lg:text-6xl font-bold text-center text-white">Notre passion, votre plaisir</h1>
                        <p className="text-white text-xl text-center">
                            Depuis notre création, nous préparons chaque plat avec des ingrédients soigneusement sélectionnés, une cuisine faite mqison et un service pensé pour
                            offrir une expérience gourmande, conviviale et mémorable.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-5 items-center justify-center">
                            <Button
                                onClick={() => router.push('')}
                                className='px-5 py-3 h-10 bg-orange-500 hover:bg-orange-800 font-semibold transition-colors duration-500'
                            >
                                Découvrir le menu <ArrowRight/>
                            </Button>
                            <Button
                                onClick={() => router.push('')}
                                className='px-5 py-3 h-10 bg-transparent border border-orange-800 hover:bg-orange-800 font-semibold transition-colors duration-500'
                            >
                                Réserver une table <Table/>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full min-h-10 py-20">
                <div className="w-full max-w-7xl relative mx-auto px-10 space-y-5">
                    <h2 className="text-center text-3xl font-semibold text-orange-500">Qui sommes nous ?</h2>
                    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        <div className="w-full space-y-5">
                            <h3 className="text-slate-800 text-xl font-semibold">Notre histoire</h3>
                            <p className="text-justify text-md text-slate-700">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium ipsa ex, fuga velit ad ipsum recusandae rerum, 
                                dicta nulla totam saepe quaerat cumque quibusdam veniam pariatur corrupti maiores. Quos deserunt iste unde est asperiores 
                                accusantium eveniet illum a excepturi nam architecto maiores blanditiis culpa sunt non reiciendis minus soluta omnis, quas 
                                quasi exercitationem ducimus, illo nobis doloremque. Maiores nihil sequi exercitationem quibusdam distinctio ab obcaecati 
                                repudiandae ea, quis, expedita ratione itaque cupiditate consectetur, sed ullam consequatur quos soluta vero illo ipsam 
                                laboriosam. Suscipit corrupti architecto eaque voluptatem consequatur laudantium dolore tempora quidem mollitia. Ipsam 
                                nesciunt voluptatem reiciendis dolorem veniam eos facilis, qui mollitia, quaerat quos sapiente! Neque voluptates nemo, 
                                corrupti fugiat quis ipsum illum accusamus accusantium possimus deserunt labore reprehenderit pariatur atque temporibus 
                                excepturi facilis perferendis totam id assumenda repellendus suscipit asperiores? Optio in magni soluta rerum voluptate 
                                recusandae laboriosam, blanditiis, eaque consectetur qui quis? Distinctio magni mollitia qui vel earum dignissimos fugiat 
                                aut soluta nemo explicabo at hic laudantium veritatis blanditiis totam, aspernatur neque sunt voluptas a? Optio, doloremque!
                            </p>
                        </div>
                        <div className="w-full rounded-2xl overflow-hidden">
                            <img 
                                src="/about-card-2.jpg" 
                                alt="matchop"
                                className="object-cover aspect-video" 
                            />
                        </div>
                    </div>

                    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        <div className="w-full rounded-2xl overflow-hidden">
                            <img 
                                src="/about-card-2.jpg" 
                                alt="matchop"
                                className="object-cover aspect-video" 
                            />
                        </div>
                        <div className="w-full space-y-5">
                            <h3 className="text-slate-800 text-xl font-semibold">Notre mission</h3>
                            <p className="text-justify text-md text-slate-700">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium ipsa ex, fuga velit ad ipsum recusandae rerum, 
                                dicta nulla totam saepe quaerat cumque quibusdam veniam pariatur corrupti maiores. Quos deserunt iste unde est asperiores 
                                accusantium eveniet illum a excepturi nam architecto maiores blanditiis culpa sunt non reiciendis minus soluta omnis, quas 
                                quasi exercitationem ducimus, illo nobis doloremque. Maiores nihil sequi exercitationem quibusdam distinctio ab obcaecati 
                                repudiandae ea, quis, expedita ratione itaque cupiditate consectetur, sed ullam consequatur quos soluta vero illo ipsam 
                                laboriosam. Suscipit corrupti architecto eaque voluptatem consequatur laudantium dolore tempora quidem mollitia. Ipsam 
                                nesciunt voluptatem reiciendis dolorem veniam eos facilis, qui mollitia, quaerat quos sapiente! Neque voluptates nemo, 
                                corrupti fugiat quis ipsum illum accusamus accusantium possimus deserunt labore reprehenderit pariatur atque temporibus 
                                excepturi facilis perferendis totam id assumenda repellendus suscipit asperiores? Optio in magni soluta rerum voluptate 
                                recusandae laboriosam, blanditiis, eaque consectetur qui quis? Distinctio magni mollitia qui vel earum dignissimos fugiat 
                                aut soluta nemo explicabo at hic laudantium veritatis blanditiis totam, aspernatur neque sunt voluptas a? Optio, doloremque!
                            </p>
                        </div>
                    </div>

                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {
                            values.map((p) => (
                                <div
                                    key={p.id}
                                    className="w-full px-10 py-5 hover:-translate-y-5 duration-500 rounded-2xl flex gap-5 items-center bg-slate-100"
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
                </div>
            </section>

            <section className="w-full min-h-10 py-20 bg-orange-50">
                <div className="w-full max-w-7xl relative mx-auto px-10 space-y-5">
                    <h2 className="text-center text-3xl font-semibold text-orange-500">Notre cuisine</h2>
                    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        <div className="w-full rounded-2xl overflow-hidden">
                            <img 
                                src="/icon-2.png" 
                                alt="matchop"
                                className="object-cover aspect-square" 
                            />
                        </div>
                        <div className="w-full space-y-5">
                            <h3 className="text-slate-800 text-xl font-semibold">Une cuisine qui fait la difference</h3>
                            <p className="text-justify text-md text-slate-700">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium ipsa ex, fuga velit ad ipsum recusandae rerum, 
                                dicta nulla totam saepe quaerat cumque quibusdam veniam pariatur corrupti maiores. Quos deserunt iste unde est asperiores 
                                accusantium eveniet illum a excepturi nam architecto maiores blanditiis culpa sunt non reiciendis minus soluta omnis, quas 
                                quasi exercitationem ducimus, illo nobis doloremque. Maiores nihil sequi exercitationem quibusdam distinctio ab obcaecati 
                                repudiandae ea, quis, expedita ratione itaque cupiditate consectetur, sed ullam consequatur quos soluta vero illo ipsam 
                                laboriosam. Suscipit corrupti architecto eaque voluptatem consequatur laudantium dolore tempora quidem mollitia. Ipsam 
                                nesciunt voluptatem reiciendis dolorem veniam eos facilis, qui mollitia, quaerat quos sapiente! Neque voluptates nemo, 
                                corrupti fugiat quis ipsum illum accusamus accusantium possimus deserunt labore reprehenderit pariatur atque temporibus 
                                excepturi facilis perferendis totam id assumenda repellendus suscipit asperiores? Optio in magni soluta rerum voluptate 
                                recusandae laboriosam, blanditiis, eaque consectetur qui quis? Distinctio magni mollitia qui vel earum dignissimos fugiat 
                                aut soluta nemo explicabo at hic laudantium veritatis blanditiis totam, aspernatur neque sunt voluptas a? Optio, doloremque!
                            </p>
                        </div>
                    </div>

                    <h2 className="text-center text-3xl font-semibold text-orange-500">Les chiffres parlent d'eux</h2>
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {
                            kpi.map((k) => (
                                <div
                                    key={k.id}
                                    className="w-full bg-slate-50 px-10 py-5 space-y-5 rounded-2xl hover:-translate-y-4 duration-500"
                                >
                                    <div className="flex items-center justify-center">{k.icon}</div>
                                    <h2 className="text-slate-700 font-semibold text-center">{k.qte}</h2>
                                    <p className="text-center text-sm">{k.info}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </section>

            <section className="w-full min-h-10 py-20">
                <div className="max-w-7xl w-full relative mx-auto px-10 space-y-5">
                    <h2 className="text-center text-3xl font-semibold text-orange-500">Notre équipe</h2>
                    <p className="text-muted-foreground text-center">
                        Derrière chaque commande se trouve une équipe engagée qui travaille chaque jour pour offrir une expérience exceptionnelle.
                    </p>
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {
                            team.map((t) => (
                                <Card key={t.id}>
                                    <img 
                                        src={t.img} 
                                        alt={t.nom}
                                        className="object-cover aspect-video" 
                                    />
                                    <CardHeader>
                                        <CardTitle>{t.nom} - {t.poste}</CardTitle>
                                        <CardDescription>{t.desc}</CardDescription>
                                    </CardHeader>
                                </Card>
                            ))
                        }
                    </div>
                    {/* <Carousel
                        opts={{
                            align: 'start',
                            loop: true
                        }}
                        className="w-full"
                    >
                        <CarouselContent>

                        </CarouselContent>
                    </Carousel> */}
                </div>
            </section>
            <Contact/>
        </main>
    )
}
