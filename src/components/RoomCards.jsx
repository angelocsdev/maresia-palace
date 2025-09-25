import React, { useRef } from 'react';
import './RoomCards.css';

const rooms = [
  {
    id: 1,
    title: "Suíte Master",
    description: "Vista para o mar, cama king size e hidromassagem.",
    image: "/rooms/quarto2.jpg"
  },
  {
    id: 2,
    title: "Quarto Deluxe",
    description: "Ambiente moderno, ar-condicionado e varanda.",
    image: "/rooms/quarto1.jpg"
  },
  {
    id: 3,
    title: "Standard",
    description: "Conforto e praticidade por um preço acessível.",
    image: "/rooms/quarto3.jpg"
  },
  {
    id: 4,
    title: "Família",
    description: "Espaçoso, ideal para grupos ou famílias.",
    image: "/rooms/quarto4.jpg"
  }
];

const RoomCards = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const card = scrollRef.current.querySelector('.room-card'); // pega o primeiro card
      if (card) {
        const style = getComputedStyle(scrollRef.current);
        const gap = parseInt(style.columnGap || style.gap || 16, 10); // pega o gap real do CSS
        const cardWidth = card.offsetWidth + gap; // largura do card + gap

        const scrollTo =
          direction === 'left'
            ? scrollRef.current.scrollLeft - cardWidth
            : scrollRef.current.scrollLeft + cardWidth;

        scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="room-cards-container">
      <button className="scroll-btn left" onClick={() => scroll('left')}>‹</button>
      
      <div className="cards-wrapper" ref={scrollRef}>
        {rooms.map((room) => (
          <div key={room.id} className="room-card">
            <img src={room.image} alt={room.title} />
            <h3>{room.title}</h3>
            <p>{room.description}</p>
          </div>
        ))}
      </div>

      <button className="scroll-btn right" onClick={() => scroll('right')}>›</button>
    </div>
  );
};

export default RoomCards;
