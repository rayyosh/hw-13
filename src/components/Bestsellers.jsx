import React from 'react';
import ProductCard from './ProductCard';
import './Bestsellers.css';

const bouquetsData = [
  {
    id: 1,
    title: 'Нежность пионов',
    price: '350 000 сум',
    tag: 'Хит',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Розовый рассвет',
    price: '280 000 сум',
    tag: 'Новинка',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Ванильное облако',
    price: '420 000 сум',
    tag: '-15%',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    title: 'Шёлковый ветер',
    price: '310 000 сум',
    tag: 'Хит',
    image: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=600&q=80',
  },
];

const Bestsellers = () => {
  return (
    <section className="bestsellers">
      <h2 className="section-title">Популярные букеты</h2>
      <div className="bestsellers-grid">
        {bouquetsData.map((item) => (
          <ProductCard
            key={item.id}
            title={item.title}
            price={item.price}
            tag={item.tag}
            image={item.image}
          />
        ))}
      </div>
    </section>
  );
};

export default Bestsellers;