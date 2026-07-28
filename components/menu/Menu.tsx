import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel"

const carouselMenu = [
    {
        id: 1,
        img: '/plats/curry.jpg',
        name: 'Curry',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 2,
        img: '/plats/maison.jpg',
        name: 'Maison',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 3,
        img: '/plats/plat-8.png',
        name: 'Pizza au fromage',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 4,
        img: '/plats/somon.jpg',
        name: 'Somon',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 5,
        img: '/plats/plat-3.png',
        name: 'Poisson frit',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 6,
        img: '/plats/souris.jpg',
        name: 'Souris',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 7,
        img: '/plats/plat-7.png',
        name: 'Bugger',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 8,
        img: '/plats/plat-5.png',
        name: 'Schawarma',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
]

export default function Menu() {
    return (
        <Carousel
            opts={{
                align: 'start',
                loop: true
            }}
            className="w-full"
        >
            <CarouselContent>
                {
                    carouselMenu.map((menu) => (
                        <CarouselItem
                            key={menu.id}
                            className="basis-[85%] sm:basis-[45%] lg:basis-[30%]"
                        >
                            <Card>
                                <img 
                                    src={menu.img}
                                    alt={menu.name}
                                    className="object-cover aspect-video" 
                                />
                                <CardHeader>
                                    <CardTitle>{menu.name}</CardTitle>
                                    <CardDescription>{menu.desc}</CardDescription>
                                </CardHeader>
                            </Card>
                        </CarouselItem>
                    ))
                }
            </CarouselContent>
        </Carousel>
    )
}
