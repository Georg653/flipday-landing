import { useState } from 'react'; // <-- Импортируем useState
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { Modal } from './components/Modal/Modal'; // <-- Импортируем Modal
import { Adventures } from "./sections/Adventures/Adventures";
import { Hero } from "./sections/Hero/Hero";
import { Mission } from "./sections/Mission/Mission";
import { Problem } from "./sections/Problem/Problem";
import { Rewards } from "./sections/Rewards/Rewards";
import { Study } from "./sections/Study/Study";

function App() {
  // Состояние для управления видимостью модального окна
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Функции для открытия и закрытия
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      {/* Передаем функцию открытия в Header */}
      <Header onDownloadClick={openModal} />
      
      {/* Наше модальное окно */}
      <Modal isOpen={isModalOpen} onClose={closeModal} />

      <main>
        {/* Передаем функцию открытия в Hero */}
        <Hero onDownloadClick={openModal} />
        <Adventures />
        <Rewards />
        <Study />
        <Problem />
        {/* Передаем функцию открытия в Mission */}
        <Mission onDownloadClick={openModal} />
      </main>
      <Footer />
    </>
  )
}

export default App