import Header from './components/Header'
import Hero from './components/Hero'
import DivisionGrid from './components/DivisionGrid'
import TrustStrip from './components/TrustStrip'
import VerifiedAccount from './components/VerifiedAccount'
import ProductGroups from './components/ProductGroups'
import ItemTypeLogos from './components/ItemTypeLogos'
import Divisions from './components/Divisions'
import AfterSales from './components/AfterSales'
import OurPromise from './components/OurPromise'
import Coverage from './components/Coverage'
import FaqContact from './components/FaqContact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import {useSmoothScroll} from './hooks/useSmoothScroll'

// Homepage, top to bottom: impress, earn trust, show why to register, show everything BanglaCat
// does and why to trust it, prove it is nearby, then answer doubts and take the lead.
const App = () => {
  useSmoothScroll()

  return (
    <>
      <main className='bg-canvas text-ink'>
        <Header />
        <Hero />
        <DivisionGrid />
        <TrustStrip />
        <ItemTypeLogos />
        <VerifiedAccount />
        <ProductGroups />
        <Divisions />
        <AfterSales />
        <OurPromise />
        <Coverage />
        <FaqContact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}

export default App
