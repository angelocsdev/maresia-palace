import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ReservationForm from './components/Reservation';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { useState, useEffect } from 'react';
import './App.css';
import RoomCards from './components/RoomCards';

// Imagens para os cards do About
import academia1 from './assets/images/academia1.jpg';
import familia1 from './assets/images/familia1.jpg';
import piscina2 from './assets/images/piscina2.jpg';

import hotel from '../public/hotel.svg';

import logo from '../public/logo.png';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Dados dos cards do About (apenas 1 imagem por card)
  const aboutCards = [
    {
      id: 1,
      title: 'Família',
      description: 'Ambiente acolhedor para você e toda a sua família aproveitarem momentos especiais.',
      image: familia1,
    },
    {
      id: 2,
      title: 'Academia',
      description: 'Mantenha sua rotina saudável durante a estadia em nossa academia completa.',
      image: academia1,
    },
    {
      id: 3,
      title: 'Piscina',
      description: 'Relaxe e aproveite os dias de sol em nossas piscinas modernas e confortáveis.',
      image: piscina2,
    },
  ];

  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                {/* HOME */}
                <section id="home" style={{ padding: '2rem' }}>
                  <img id="logo-png" src={ logo } alt="logo-maresia-palace" />
                  <h1>Bem-vindo ao Maresia Palace</h1>
                  <p>Seu refúgio de conforto e tranquilidade.</p>
                </section>

                <section id='desconto'>
                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z"/></svg>
                  <p style={{padding: '5px'}}> Associados economizam a partir de 10% em nossos hotéis.</p>
                </section>

                {/* ABOUT */}
                <section id="about" style={{ padding: '2rem', backgroundColor: '#181152' }}>
                  <h2 style={{ color: '#fff', padding: '10px'}}>Sobre Nós</h2>
                  <p>Maresia Palace é um hotel que oferece acomodações luxuosas com vista para o mar</p>
                  
                  <div className="about-cards" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', color: 'black' }}>
                    {aboutCards.map((card) => (
                      <div
                        key={card.id}
                        className="card"
                        style={{
                          width: '300px',
                          border: '1px solid #ddd',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)', backgroundColor: 'white'
                        }}
                      >
                        <img src={card.image} alt={card.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <div style={{ padding: '1rem' }}>
                          <h3>{card.title}</h3>
                          <p>{card.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* ROOMS */}
                <section id="rooms" style={{ padding: '2rem', border: '1px solid rgba(139, 139, 139, 0.288)' }}>
                  <h2 style={{ color: '#333', textAlign: 'left'}}>Quartos</h2>
                  <RoomCards />
                </section>
                <ReservationForm />
              </>
            }
          />

          {/* Rota de Login */}
          <Route path="/login" element={<Login />} />

          {/* Rota para o painel administrativo */}
          <Route path="/admin" element={user ? <AdminPanel /> : <Login />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;