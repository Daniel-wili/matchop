import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel"

const carouselBoissons = [
    {
        id: 1,
        img: '/boissons/home-coffee.png',
        name: 'Café glacé',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 1,
        img: '',
        name: '',
        desc: ''
    },
    {
        id: 1,
        img: '',
        name: '',
        desc: ''
    },
    {
        id: 1,
        img: '',
        name: '',
        desc: ''
    },
    {
        id: 1,
        img: '',
        name: '',
        desc: ''
    },
    {
        id: 1,
        img: '',
        name: '',
        desc: ''
    },
    {
        id: 1,
        img: '',
        name: '',
        desc: ''
    },
    {
        id: 1,
        img: '',
        name: '',
        desc: ''
    },
]

export default function Boissons() {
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
                    carouselBoissons.map((boisson) => (
                        <CarouselItem
                            key={boisson.id}
                            className="basis-[85%] sm:basis-[45%] lg:basis-[30%]"
                        >
                            <Card>
                                <img 
                                    src={boisson.img} 
                                    alt={boisson.name}
                                    className="object-cover aspect-video" 
                                />
                                <CardHeader>
                                    <CardTitle>{boisson.name}</CardTitle>
                                    <CardDescription>{boisson.desc}</CardDescription>
                                </CardHeader>
                            </Card>
                        </CarouselItem>
                    ))
                }
            </CarouselContent>
        </Carousel>
    )
}
