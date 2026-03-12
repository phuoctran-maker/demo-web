import Header from './components/Header'
import Hero from './components/Hero'
import Collections from './components/Collections'
import Featured from './components/Featured'
import WhyUs from './components/WhyUs'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Collections />
        <Featured />
        <WhyUs />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

export default App
