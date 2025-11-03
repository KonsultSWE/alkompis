'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const mediaMentions = [
  {
    publication: 'Svenska Dagbladet',
    date: '2016-02-25',
    url: 'https://www.svd.se/a/d11/succe-for-sajt-med-svenska-nyheter-pa-arabiska'
  },
  {
    publication: 'Dagens Nyheter',
    date: '2016-04-11',
    url: 'https://www.dn.se/sthlm/al-kompis-ger-ut-tidning-for-en-splittrad-malgrupp/'
  },
  {
    publication: 'Dagens Media',
    date: '2020-02-17',
    url: 'https://www.dagensmedia.se/nyheter/blogg/sa-blev-arabiska-alkompis-ett-nyhetsmedium-att-rakna-med-i-sverige/'
  },
  {
    publication: 'Expressen',
    date: '2020-03-31',
    url: 'https://www.expressen.se/tv/nyheter/coronaviruset/sa-information-na-ut-till-alla-myndighetsspraket-behover-fortydligas/'
  },
  {
    publication: 'Dagens Media',
    date: '2020-10-02',
    url: 'https://www.dagensmedia.se/medier/digitalt/alkompis-gor-webb-tv-for-arabisktalande-tillsammans-med-facebook/'
  },
  {
    publication: 'Aftonbladet Debatt',
    date: '2021-12-10',
    url: 'https://www.aftonbladet.se/debatt/a/oWexB0/darfor-struntar-manga-utrikesfodda-i-vaccinet'
  },
  {
    publication: 'SVT Nyheter',
    date: '2022-02-07',
    url: 'https://www.svt.se/nyheter/inrikes/mediehuset-alkompis-extrema-krafter-utnyttjar-tragiska-fall-fran-verkligheten'
  },
  {
    publication: 'Medierna (Podcast)',
    date: '2022-02-12',
    url: 'https://sverigesradio.se/avsnitt/gravidfragan-till-annie-loof-kom-fran-expressen-desinformationskampanjens-aktorer-och-kritik-mot-ugs-exponering-av-barn'
  },
  {
    publication: 'Dagens Nyheter',
    date: '2022-05-19',
    url: 'https://www.dn.se/kultur/tidigare-medarbetare-papekade-fel-hos-radio-sweden-de-erkande-inte-och-rattade-inte/'
  },
  {
    publication: 'Mediepodden (Podcast)',
    date: '2022-05-12',
    url: 'https://mediepodden.se/uncategorized/861/'
  },
  {
    publication: 'Aftonbladet Debatt',
    date: '2022-07-11',
    url: 'https://www.aftonbladet.se/debatt/a/8Qn54G/lat-inte-extremisterna-ta-invandrarnas-roster'
  },
  {
    publication: 'Dagens Opinion',
    date: '2022-08-10',
    url: 'https://dagensopinion.se/artikel/filmer-pa-arabiska-ska-visa-skillnader-mellan-partierna/'
  },
  {
    publication: 'Aftonbladet Debatt',
    date: '2022-09-10',
    url: 'https://www.aftonbladet.se/debatt/a/P49GlX/vi-invandrare-kanner-inte-igen-sig-i-valrorelsen'
  },
  {
    publication: 'The Local (podcast)',
    date: '2022-09-10',
    url: 'https://www.thelocal.se/20220910/podcast-why-is-no-one-talking-to-immigrants-in-this-election/'
  },
  {
    publication: 'The Local',
    date: '2022-02-22',
    url: 'https://www.thelocal.se/20220222/interview-why-immigrant-families-in-sweden-might-distrust-social-services/'
  },
  {
    publication: 'Sydsvenskan',
    date: '2022-11-16',
    url: 'https://www.sydsvenskan.se/2022-11-16/de-faktakollade-drevet-mot-paret–blev-sjalva-utsatta-for-hatstorm'
  },
  {
    publication: 'Dagens Nyheter',
    date: '2022-11-18',
    url: 'https://www.dn.se/sverige/sa-hamnade-nyhetskanalen-alkompis-ofrivilligt-mitt-i-kulturkriget/'
  },
  {
    publication: 'Journalisten',
    date: '2022-12-15',
    url: 'https://www.journalisten.se/nyheter/alkompis-far-hot-om-utpressning-och-att-brannas-nar-de-granskar-falsk-information-om'
  },
  {
    publication: 'TV4',
    date: '2023-03-13',
    url: 'https://www.tv4.se/artikel/7nzzErpOFlx9yT4RmVYCxX/alkompis-prisas-goer-svensk-journalistik-pa-arabiska'
  },
  {
    publication: 'Journalisten',
    date: '2023-03-20',
    url: 'https://www.journalisten.se/nyheter/alkompis-fokuserar-pa-noje-och-mat-under-ramadan'
  },
  {
    publication: 'Resume',
    date: '2023-05-27',
    url: 'https://www.resume.se/insikt/helgintervjuer/hon-leder-sveriges-storsta-arabiska-nyhetssajt-forvanande-att-byraerna-inte-har-koll-pa-oss/'
  },
  {
    publication: 'TV4',
    date: '2023-08-14',
    url: 'https://www.tv4.se/klipp/va/20673724/hot-riktas-mot-svenska-arabsprakiga-medier-man-kanner-sig-otrygg'
  },
  {
    publication: 'Resume (podcast)',
    date: '2023-08-24',
    url: 'https://www.resume.se/alla-nyheter/podcast/alkompis-julia-agha-for-manga-har-vi-varit-det-forsta-motet-med-sverige/'
  },
  {
    publication: 'EXPO (podcast)',
    date: '2023-08-25',
    url: 'https://expo.se/fakta/podcasts/trycket-%C3%B6kar-p%C3%A5-svenska-muslimer'
  },
  {
    publication: 'Svenska Dagbladet',
    date: '2023-10-29',
    url: 'https://www.svd.se/a/WRze0j/sverigebilden-uppfattas-som-islamfientligt'
  },
  {
    publication: 'Dagens Media',
    date: '2023-11-02',
    url: 'https://www.dagensmedia.se/medier/medier/alkompis-vd-ar-arets-mediaamazon/'
  },
  {
    publication: 'SvD',
    date: '2024-01-11',
    url: 'https://www.svd.se/a/veLprX/kriget-i-gaza-wael-al-dahdouh-en-symbol-for-krigets-journalister'
  },
  {
    publication: 'Dagens Media',
    date: '2024-02-17',
    url: 'https://www.dagensmedia.se/medier/dagspress/alkompis-om-vagen-framat-goteborg-nasta/'
  },
  {
    publication: 'Journalisten',
    date: '2024-10-29',
    url: 'https://www.journalisten.se/nyheter/aftonbladet-och-alkompis-gor-podd-pa-arabiska-med-hjalp-av-ai/'
  },
  {
    publication: 'Journalisten',
    date: '2024-12-17',
    url: 'https://www.journalisten.se/fordjupning/brobyggare-i-polariserat-sverige/'
  }
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#202124] w-full overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-b from-gray-50 to-white dark:from-[#202124] dark:to-[#2d2d2d] border-b border-gray-200 dark:border-[#3c4043]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Alkompis - Svenska nyheter på arabiska
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300">
              Din källa för svenska nyheter på arabiska
            </p>
          </div>
          
          {/* Hero Image - Three Framed Prints */}
          <div className="relative w-full max-w-5xl mx-auto">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] rounded-lg overflow-hidden shadow-2xl bg-off-white dark:bg-gray-800">
              {/* Hero Image - Three Framed Prints with Alkompis Branding */}
              <Image
                src="/omoss.jpg"
                alt="Alkompis framed art prints - Three modern framed prints with Alkompis branding displayed on a clean wall with decorative vases and Swedish flag"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 80vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        
        {/* Om Alkompis */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Om Alkompis
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 text-base sm:text-lg">
              Alkompis är ett mediehus som sedan 2012 skriver svenska nyheter och samhällsinformation på arabiska. Vi är en 
              brobyggare mellan det svenska samhället och nya svenskar. En stor del av våra läsare pratar även svenska, men 
              föredrar att konsumera nyheter, samhällsinformation och nöje på sitt modersmål. Med 600 000 arabisktalande i 
              Sverige är vi det självklara valet för att nå målgruppen. Vi har hög trovärdighet och känner vår målgrupp bättre 
              än någon annan.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 text-base sm:text-lg">
              Alkompis finns idag i alla relevanta digitala kanaler genom vilka vi når hundratusentals arabisktalande i Sverige 
              varje månad. Vår dagliga nyhetssändning med nyheter om Sverige på arabiska har över 40 000 visningar varje vardag 
              över våra plattformar och vi har flera veckovisa studioprogram inom olika teman.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 text-base sm:text-lg">
              <Link href="https://ads.alkompis.se/" className="text-red-600 dark:text-red-400 hover:underline font-medium">
                Vill du annonsera på Alkompis? Klicka här för att läsa mer
              </Link>
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
              För nyhetstips vänligen kontakta oss på{' '}
              <a href="mailto:info@alkompis.com" className="text-red-600 dark:text-red-400 hover:underline">
                info@alkompis.com
              </a>
            </p>
          </div>
        </motion.section>

        {/* Alkompis uppdrag och värdegrund */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Alkompis uppdrag och värdegrund
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 text-base sm:text-lg">
              Alkompis uppdrag är att främja integrationen genom att fylla informationsgapet i samhället. Vi är ett svenskt 
              mediehus som utgår från svenska demokratiska värderingar såsom yttrandefrihet, jämställdhet och alla människors 
              lika värde. Vår journalistik är etniskt, religiöst och politiskt oberoende, och all information vi publicerar 
              är faktagranskad, sann och relevant. Vi tror på ett öppet och tolerant samhälle genom ökad transparens, respekt 
              och kommunikation.
            </p>
          </div>
        </motion.section>

        {/* Vår organisation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Vår organisation
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 text-base sm:text-lg">
              Alkompis grundades av Mahmoud Agha i Stockholm år 2012. Mahmoud är idag chefredaktör och ansvarig utgivare. 
              Alkompis organisation består av cirka 11 personer som är journalister, filmare, redigerare, webbutvecklare, 
              programledare, projektledare och säljare. Julia Agha är vd.
            </p>
          </div>
        </motion.section>

        {/* Så finansieras Alkompis */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Så finansieras Alkompis
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 text-base sm:text-lg">
              All vår journalistik är gratis och vår verksamhet är till ca 90% finansierad genom annonser. Vi hanterar själva 
              större delen av vår annonsförsäljning och våra kunder är företag, myndigheter och organisationer som vill nå ut 
              med information eller sälja produkter och tjänster till vår målgrupp som är svår att nå genom andra svenska medier.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
              Alkompis har fått redaktionsstöd från Mediemyndigheten åren 2020, 2021, 2022, 2024 samt 2025. År 2020 fick 
              Alkompis även stöd för lokal journalistik då vi bevakade särskilda lokala områden, så kallade vita fläckar, i 
              Stockholms förorter. Samtliga belopp framgår av Mediemyndighetens hemsida, såväl som villkoren som krävs för att 
              få stöd.
            </p>
          </div>
        </motion.section>

        {/* Kontakta oss */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12 sm:mb-16 bg-white dark:bg-[#2d2d2d] p-6 sm:p-8 rounded-lg shadow-md"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Kontakta oss
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Redaktion</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-1">
                För att komma i kontakt med oss, vänligen maila eller ring
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <a href="mailto:info@alkompis.com" className="text-red-600 dark:text-red-400 hover:underline">info@alkompis.com</a> / <a href="tel:084288581" className="text-red-600 dark:text-red-400 hover:underline">08-428 85 81</a>
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">VD</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-1">Julia Agha</p>
              <p className="text-gray-700 dark:text-gray-300">
                <a href="mailto:julia@alkompis.com" className="text-red-600 dark:text-red-400 hover:underline">julia@alkompis.com</a> / <a href="tel:0737005291" className="text-red-600 dark:text-red-400 hover:underline">073-700 52 91</a>
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Chefredaktör & ansvarig utgivare</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-1">Mahmoud Agha</p>
              <p className="text-gray-700 dark:text-gray-300">
                <a href="mailto:mahmoud@alkompis.com" className="text-red-600 dark:text-red-400 hover:underline">mahmoud@alkompis.com</a>
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Nyhetschef och stf. ansvarig utgivare</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-1">Mouhannad Abou Zytoon</p>
              <p className="text-gray-700 dark:text-gray-300">
                <a href="mailto:mouhannad@alkompis.com" className="text-red-600 dark:text-red-400 hover:underline">mouhannad@alkompis.com</a>
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Affärsutveckling & annonsering</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-1">Dan Levin</p>
              <p className="text-gray-700 dark:text-gray-300">
                <a href="mailto:dan@alkompis.com" className="text-red-600 dark:text-red-400 hover:underline">dan@alkompis.com</a> / <a href="tel:0700911596" className="text-red-600 dark:text-red-400 hover:underline">070-091 15 96</a>
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Utgivare</h3>
              <p className="text-gray-700 dark:text-gray-300">Alkompis Communication AB (org. nr 559169-6140)</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Postadress</h3>
              <p className="text-gray-700 dark:text-gray-300">Kungsholmsgatan 10</p>
              <p className="text-gray-700 dark:text-gray-300">112 27 Stockholm</p>
              <p className="text-gray-700 dark:text-gray-300">
                <a href="mailto:info@alkompis.com" className="text-red-600 dark:text-red-400 hover:underline">info@alkompis.com</a>
              </p>
            </div>
          </div>
        </motion.section>

        {/* Alkompis i svensk media */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Alkompis i svensk media
          </h2>
          <div className="space-y-4">
            {mediaMentions.map((mention, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-4 bg-white dark:bg-[#2d2d2d] rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {mention.publication}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(mention.date).toLocaleDateString('sv-SE', { year: 'numeric', month: 'numeric', day: 'numeric' })}
                    </p>
                  </div>
                  <a
                    href={mention.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600 dark:text-red-400 hover:underline text-sm break-all"
                  >
                    {mention.url}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      <Footer />
    </main>
  )
}

