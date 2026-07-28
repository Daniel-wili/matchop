import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel"

const carouselDesserts = [
    {
        id: 1,
        img: '/desserts/cafe.jpg',
        name: 'Café noir',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 2,
        img: '/desserts/des-1.png',
        name: 'Jus de mangue',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 3,
        img: '/desserts/des-2.png',
        name: 'Glace au chocolat',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 4,
        img: '/desserts/des-3.png',
        name: 'Gateau au chocolat',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 5,
        img: '/desserts/des-4.png',
        name: 'Gateau à l\'orange',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 6,
        img: '/desserts/dome.png',
        name: 'Dome',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 7,
        img: '/desserts/des-5.png',
        name: 'Gateau chocolat fraise',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 8,
        img: '/desserts/des-6.png',
        name: 'Moulant',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
]

export default function Dessert() {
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
                    carouselDesserts.map((dessert) => (
                        <CarouselItem
                            key={dessert.id}
                            className="basis-[85%] sm:basis-[45%] lg:basis-[30%]"
                        >
                            <Card>
                                <img 
                                    src={dessert.img}
                                    alt={dessert.name} 
                                    className="object-cover aspect-video"
                                />
                                <CardHeader>
                                    <CardTitle>{dessert.name}</CardTitle>
                                    <CardDescription>{dessert.desc}</CardDescription>
                                </CardHeader>
                            </Card>
                        </CarouselItem>
                    ))
                }
            </CarouselContent>
        </Carousel>
    )
}
