import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import { menuApi } from '../lib/api.js';
import heroMain from '../../imports/image_20.png';
import heroMini from '../../imports/nurger_2.png';
import burgerHot from '../../imports/Layer_0_copy_2_1.png';
import burgerBbq from '../../imports/image_20.png';
import burgerClassic from '../../imports/nurger_2.png';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const imageMap = {
    1: burgerHot,
    2: burgerBbq,
    3: burgerClassic,
  };

  useEffect(() => {
    menuApi.list()
      .then(data => setFeatured(
        (data.items || []).slice(0, 3).map((item) => ({
          ...item,
          image: imageMap[item.id] || item.image,
        }))
      ))
      .catch(() => {});
  }, []);

  return (
    <div className="home">
      <Navbar />

      <section className="hero">
        <div className="hero__left">
          <div className="hero__tag">THE ORIGINAL BURGER</div>
          <h1 className="hero__title">YumBurger</h1>
          <p className="hero__subtitle">
            Our burgers, bold in every bite — simple, juicy, unforgettable.
          </p>
          <div className="hero__actions">
            <Link to="/signup" className="btn btn-primary">Account</Link>
            <Link to="/menu" className="btn btn-outline">See Menu</Link>
          </div>
        </div>

        <div className="hero__right">
          
          <div className="hero__burger-secondary">
            <img src={heroMain} alt="" />
          </div>
          <div className="hero__burger-tertiary" aria-hidden="true" />
        </div>
      </section>

      <section className="featured">
        {featured.map((burger, i) => (
          <article
            className="featured-card fade-up"
            key={burger.id}
            style={{ animationDelay: `${i * 0.1}s` }}
            onClick={() => navigate('/menu')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/menu')}
          >
            <img src={burger.image} alt={burger.name} />
            <div className="featured-card__body">
              <div className="featured-card__info">
                <h4>{burger.shortName || burger.name}</h4>
                <span className="featured-card__price">{burger.price}dt</span>
              </div>
              <span className="featured-card__cta">See Menu</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
