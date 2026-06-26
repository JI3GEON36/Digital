import  Header  from "./components/Header/Header"
import classes from './App.module.css'
import { MainPage } from "./components/Main/Main"
import { Card } from "./components/Cards/Card/Card"
import { Cards } from "./components/Cards/Cards"
import { OfferPage } from "./components/Offer/OfferPage"
import { Projects } from "./components/Projects/Projects"
import { FormPage } from "./components/FormPage/FormPage"

function App() {

  return (
    <>
      <div className="app">
       <Header />

       <MainPage />

       <Cards />

       <OfferPage />

       <Projects />

      <FormPage />
      </div>
    </>
  )
}

export default App
