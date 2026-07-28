import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Carousel, CarouselContent, CarouselItem } from '../ui/carousel'

const carouselEnter = [
    {
        id: 1,
        img: '/entree/accras-de-morue.jpg',
        name: 'Accras de morue',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 2,
        img: '/entree/bruschetta méditéranéenne.jpg',
        name: 'Bruschetta Méditéranéenne',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 3,
        img: '/entree/salade-cesar.jpg',
        name: 'Salad Cesar',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 4,
        img: '/entree/ent-1.jpg',
        name: 'Soupe',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 5,
        img: '/entree/ent-4.jpg',
        name: 'Bole de crevette',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 6,
        img: '/entree/oeuf.jpg',
        name: 'Oeuf',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 7,
        img: '/entree/carpaccio.jpg',
        name: 'Carpaccio',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    },
    {
        id: 8,
        img: '/entree/pavlova.jpg',
        name: 'Pavlova',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.'
    }
]

export default function Enter() {
    return (
        <Carousel
            opts={{
                align: 'start',
                loop: true
            }}
            className='w-full'
        >
            <CarouselContent>
                {
                    carouselEnter.map((entrer) => (
                        <CarouselItem
                            key={entrer.id}
                            className='basis-[85%] sm:basis-[45%] lg:basis-[30%]'
                        >
                            <Card>
                                <img 
                                    src={entrer.img} 
                                    alt={entrer.name}
                                    className='object-cover aspect-video'
                                />
                                <CardHeader>
                                    <CardTitle>{entrer.name}</CardTitle>
                                    <CardDescription>{entrer.desc}</CardDescription>
                                </CardHeader>
                            </Card>
                        </CarouselItem>
                    ))
                }
            </CarouselContent>
        </Carousel>
    )
}
