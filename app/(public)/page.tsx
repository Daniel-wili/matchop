"use client"

import { Button } from "@/components/ui/button";
import { Book, User } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function PublicPage() {
    const router = useRouter()

    return (
        <main className='w-full'>
            <section className="w-full h-screen">
                <div className="w-full">
                    <Image
                        src='/hero-2.png'
                        alt="une image de couverture de Matchop"
                        fill
                    />
                </div>
                <div className="w-full h-screen absolute bg-black/50 top-0"/>

                <div className="absolute top-0 px-10 pt-30 space-y-5">
                    <h1 className="text-white font-bold text-5xl">Lorem ipsum <br /> dolor sit amet.</h1>
                    <h3 className="text-3xl text-white">Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit.</h3>
                    <p className="text-white shrink-0">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam asperiores unde ipsum consectetur debitis. <br />
                        Soluta, rerum, cupiditate, incidunt natus iure officiis quam quia impedit et sequi quidem sunt eveniet. <br />
                        Dolore vel repellendus omnis voluptatibus eaque dignissimos officiis esse quae maiores?
                    </p>
                    <div className="flex-col sm:flex-row flex gap-5">
                        <Button
                            onClick={() => router.push('/')}
                            className='px-5 py-3 bg-orange-500 text-white font-semibold hover:bg-orange-300 transition-colors duration-300'
                        >
                            Nous contacter <User/>
                        </Button>
                        <Button
                            onClick={() => router.push('')}
                            className='bg-transparent border border-orange-500 hover:bg-orange-500 font-semibold text-white px-5 py-3'
                        >
                            Découvrir notre carte <Book/>
                        </Button>
                    </div>
                </div>
            </section>

            <section className="w-full min-h-10">
                <div className="max-w-7xl w-full relative mx-auto">
                    <h2 className="text-center text-orange-500 text-3xl pt-5">Lorem ipsum dolor sit.</h2>
                    <div className="w-full flex gap-10 items-center justify-around px-10 py-5">
                        <div className="w-full overflow-hidden rounded-2xl">
                            <img src="/img-1.png" alt="une image de matchop" className="w-full object-cover aspect-video" />
                        </div>
                        <div className="w-full flex-col gap-5 flex">
                            <h3 className="text-slate-700 text-xl font-semibold">Lorem ipsum dolor sit amet.</h3>
                            <p className="text-justify">
                                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolores atque provident optio eos hic, 
                                illo repellat officia dolor, culpa voluptatem praesentium ut blanditiis quae nostrum? Nemo nesciunt 
                                ipsum optio eos. <br />
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia soluta ipsum quaerat, eum nobis non 
                                numquam suscipit rem, voluptates enim exercitationem rerum. Natus eligendi odit, quas voluptas id facere 
                                magni? Explicabo placeat ratione omnis ullam maxime consectetur ea assumenda at. <br />
                                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odio, facilis.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
