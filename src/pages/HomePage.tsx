import type { Lang } from '../config'
import Hero from '../components/Hero'
import Measure from '../components/Measure'
import Live from '../components/Live'
import Features from '../components/Features'
import Report from '../components/Report'
import History from '../components/History'
import HowItWorks from '../components/HowItWorks'
import PrivacyBand from '../components/PrivacyBand'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'

/**
 * Order follows a rider's questions: what is it (hero), what does it
 * measure, what happens during the ride, what do I get afterwards, how do I
 * start, what happens to my data, and the rest (FAQ).
 */
export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <Measure lang={lang} />
      <Live lang={lang} />
      <Features lang={lang} />
      <Report lang={lang} />
      <History lang={lang} />
      <HowItWorks lang={lang} />
      <PrivacyBand lang={lang} />
      <Faq lang={lang} />
      <FinalCta lang={lang} />
    </>
  )
}
