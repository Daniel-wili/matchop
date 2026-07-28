import Link from "next/link";

const medias = [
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
    }
]

const navigation = [
    {
        name: 'accueil',
        url: ''
    },
    {
        name: 'à propos',
        url: ''
    },
    {
        name: 'notre carte',
        url: ''
    },
    {
        name: 'notre menu',
        url: ''
    },
    {
        name: 'contact',
        url: ''
    }
]

export default function PublicFooter() {
    return (
        <footer className="w-full min-h-10 bg-orange-950 text-white">
            <div className="w-full max-w-7xl relative mx-auto px-10 py-5 text-justify">
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    <div className="w-full flex flex-col gap-5">
                        <div className="flex flex-col gap-3 items-center">
                            <img src="/name.png" alt="logo Matchop" className="w-30 h-10 rounded-sm" />
                            <div className="text-white">
                                <h3 className="text-md font-semibold">Lorem, ipsum dolor.</h3>
                                <p>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, modi.
                                </p>
                            </div>
                        </div>
                        <p className="text-white">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus laudantium esse ut sunt, labore alias illum eos sit quo optio magnam quod unde nemo est.
                        </p>
                    </div>

                    <div className="w-full flex flex-col gap-5">
                        <h3 className="text-md font-semibold text-white">Nagigation rapide</h3>
                        <ul>
                            {
                                navigation.map((nav) => (
                                    <li
                                        key={nav.name}
                                        className="text-sm text-white capitalize"
                                    >
                                        {nav.name}
                                    </li>
                                ))
                            }
                        </ul>
                    </div>

                    <div className="w-full flex flex-col gap-5">
                        <h3 className="text-md font-semibold text-white">Nos horaires</h3>
                        <p>
                            Nous somme ouvert : <br />
                            Lundi à Samedi : 8h - 22h <br />
                            Dimanche : 8h - 15h
                        </p>
                    </div>

                    <div className="w-full flex flex-col gap-5">
                        <h3 className='text-md font-semibold text-white'>Nos médias</h3>
                        <div className="flex gap-3 items-center">
                            {medias.map((item) => (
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
                </div>
                <p className="text-center text-slate-50 text-sm mt-5">
                    &copy; {new Date().getFullYear()} 
                    <Link href='https://github.com/daniel-wili' target="_blanc"> Daniel Iroume, </Link>
                    tous droits réservés.
                </p>
            </div>
        </footer>
    )
}
