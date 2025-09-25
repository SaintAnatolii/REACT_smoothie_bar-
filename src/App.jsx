//import styles from './App.module.css'

import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Goods from "./components/Goods";
import Modal_order from "./components/Modal_order";
import Modal_make from "./components/Modal_make";
import Modal_add from "./components/Modal_add";

import { observer } from "mobx-react-lite";
import { modalCartStore } from './stores/modalCartStore'
import { modalStore } from './stores/modalStore'
import { modalAddStore } from './stores/modalAddStore'; // импортируем хранилище

const App = observer(() => {

  const { isOpen } = modalCartStore
  const { isModalOpen } = modalStore
  const { isModalAddOpen, currentCocktail } = modalAddStore
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Goods />
      </main>
      <Footer />
      {isOpen && <Modal_order />}
      {isModalOpen && <Modal_make />}
      {isModalAddOpen && <Modal_add data={currentCocktail} />}
    </>
  )
})

export default App;