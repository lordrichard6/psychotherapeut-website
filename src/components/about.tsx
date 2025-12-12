import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-4">
              Über mich
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Als approbierte Psychotherapeutin begleite ich Menschen auf ihrem
              Weg zu mehr Lebensqualität und seelischem Wohlbefinden.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle>Meine Qualifikation</CardTitle>
                <CardDescription>
                  Professionelle Ausbildung und kontinuierliche Weiterbildung
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Approbation als Psychologische Psychotherapeutin</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Spezialisierung auf Verhaltenstherapie</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Regelmäßige Fort- und Weiterbildungen</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Mehrjährige Berufserfahrung</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mein Ansatz</CardTitle>
                <CardDescription>
                  Empathisch, respektvoll und lösungsorientiert
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  In meiner Praxis schaffe ich einen sicheren Raum, in dem Sie
                  sich öffnen und Ihre Gedanken und Gefühle teilen können. Ich
                  arbeite mit einem verhaltenstherapeutischen Ansatz, der
                  wissenschaftlich fundiert und gleichzeitig sehr menschlich ist.
                  Jeder Mensch ist einzigartig, daher passe ich meine Methoden
                  individuell an Ihre Bedürfnisse an.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Meine Haltung</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                Ich glaube fest daran, dass jeder Mensch die Ressourcen in sich
                trägt, um positive Veränderungen zu bewirken. Meine Aufgabe ist
                es, Sie dabei zu unterstützen, diese Ressourcen zu entdecken und
                zu nutzen. In einer vertrauensvollen therapeutischen Beziehung
                können wir gemeinsam neue Perspektiven entwickeln und konkrete
                Schritte zu mehr Lebenszufriedenheit gehen.
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Vertrauen, Wertschätzung und Respekt bilden die Grundlage meiner
                Arbeit. Ich begegne jedem Menschen mit Offenheit und ohne
                Vorurteile.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

