import { BrowserRouter as Rounter, Routes, Route } from "react-router-dom"
import HomePage from "./Web Pages/HomePage"
import ShopPage from "./Web Pages/ShopPage"
import WholesalePage from "./Web Pages/WholesalePage"
import CateringPage from "./Web Pages/CateringPage"
import HeaderSection from "./Components/HeaderSection"
import LocomotiveScroll from 'locomotive-scroll';
import FooterSection from "./Components/FooterSection"
import ScrollTheTop from "./Components/ScrollTheTop"

function App() {
  new LocomotiveScroll();

  return (
    <>
      <Rounter>
        <ScrollTheTop />
        <HeaderSection />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ShopPage" element={<ShopPage />} />
          <Route path="/WholesalePage" element={<WholesalePage />} />
          <Route path="/CateringPage" element={<CateringPage />} />
        </Routes>
        <FooterSection />
      </Rounter>
    </>
  )
}

export default App
