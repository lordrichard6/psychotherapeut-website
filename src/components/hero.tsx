import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Willkommen in meiner
            <span className="block text-blue-600 dark:text-blue-400 mt-2">
              Psychotherapeutischen Praxis
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 leading-relaxed">
            Gemeinsam finden wir Wege zu mehr Wohlbefinden, innerer Stärke und
            einem erfüllteren Leben. In einem geschützten Raum begleite ich Sie
            auf Ihrem persönlichen Weg der Veränderung.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button size="lg" asChild>
              <Link href="#contact">Termin vereinbaren</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#about">Mehr erfahren</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

