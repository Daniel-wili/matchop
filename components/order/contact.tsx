import { useRouter } from "next/navigation";
import { Button } from "../ui/button";

export default function Contact() {
    const router = useRouter()

    return (
        <section className="w-full min-h-10 py-20 px-10">
            <div className="w-full max-w-7xl relative mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 px-5">
                    <div className="w-full space-y-5">
                        <h4 className="text-md text-slate-700 font-extralight uppercase">Réservez dès maintenant</h4>
                        <h2 className="text-3xl font-semibold text-orange-500">Une table vous attend</h2>
                        <p className="text-justify text-slate-400 shrink-0">
                            Que se soit pour un diner romantique, un repas en famille ou un évènement spécial, réservez votre table facilement.
                        </p>
                    </div>
                    <div className="w-full space-y-5 flex justify-end">
                        <Button
                            onClick={() => router.push('/contact')}
                            className='font-semibold px-5 py-3 bg-orange-500 hover:bg-orange-300 transition-colors duration-500'
                        >
                            Faire un réservation
                        </Button>
                        <div className="w-full">
                            <img src="/icon-1.png" alt="un chef de matchop" className="w-70 h-70 object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
