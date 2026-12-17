import { useEffect, useState } from 'react';
import './App.css';

const EMAIL = 'hello@formastudio.ru';

const NAV = [
  { href: '#about', label: 'О студии' },
  { href: '#projects', label: 'Проекты' },
  { href: '#services', label: 'Услуги' },
  { href: '#contact', label: 'Контакты' },
];

// Тексты и характеристики проектов — заглушки, замените на свои.
// Фото лучше положить в src/assets и импортировать вместо ссылок Unsplash.
const PROJECTS = [
  {
    name: 'Nordic Pavilion',
    text: 'Частная резиденция на побережье, рассчитанная на сильный ветер и панорамный вид на залив.',
    meta: [
      ['Место', 'Балтийское побережье'],
      ['Год', '2025'],
      ['Площадь', '320 м²'],
    ],
    small:
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
    large:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
    alt: 'Nordic Pavilion',
  },
  {
    name: 'Concrete Gallery',
    text: 'Квартира под коллекцию живописи: бетонные стены, дубовый пол и свет, который не бликует на холстах.',
    meta: [
      ['Место', 'Москва'],
      ['Год', '2024'],
      ['Площадь', '140 м²'],
    ],
    small:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    large:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    alt: 'Concrete Gallery',
  },
];

const STAGES = [
  {
    title: 'Исследование',
    text: 'Изучаем участок или помещение, считаем инсоляцию, фиксируем ваши привычки и бюджет.',
  },
  {
    title: 'Проектирование',
    text: 'Делаем планы, разрезы и макеты, подбираем материалы и согласуем каждое решение с вами.',
  },
  {
    title: 'Авторский надзор',
    text: 'Приезжаем на объект, проверяем узлы и отделку, чтобы построенное совпало с чертежами.',
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = () => setMenuOpen(true);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Имя: ${f.get('name')}\nКак связаться: ${f.get('contact')}\n\n${f.get('message')}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      'Заявка с сайта FORMA'
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <div className={`menu-overlay ${menuOpen ? 'active' : ''}`} aria-hidden={!menuOpen}>
        <div className="menu-header">
          <span className="logo">FORMA</span>
          <button type="button" className="close-btn" onClick={closeMenu}>
            Закрыть
          </button>
        </div>
        <nav className="menu-links" aria-label="Основная навигация">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="menu-item" onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="menu-footer">
          <span>FORMA Studio, 2026</span>
          <div className="socials">
            <a href="https://t.me/" onClick={closeMenu}>Telegram</a>
            <a href="https://instagram.com/" onClick={closeMenu}>Instagram</a>
          </div>
        </div>
      </div>

      <header className="header">
        <a href="#about" className="logo">FORMA</a>
        <button type="button" className="burger-btn" onClick={openMenu} aria-label="Открыть меню">
          <span />
          <span />
          <span />
        </button>
      </header>

      <main>
        <section id="about" className="approach-section">
          <div className="approach-left">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
              alt="Гостиная с бетонной стеной и деревянной мебелью"
              className="img-tall"
            />
          </div>

          <div className="approach-right">
            <div className="text-block">
              <h1>Проектируем дома и интерьеры без лишнего</h1>
              <p>
                Мы начинаем с участка и света: где встаёт солнце, откуда дует ветер, как человек
                проходит по дому в течение дня. Потом выбираем бетон, дерево и камень и оставляем
                их видимыми.
              </p>
              <p>
                Ведём проект от первого обмера до последней розетки, поэтому за результат
                отвечает одна команда.
              </p>
              <a href="#contact" className="text-link">Обсудить проект</a>
            </div>

            <div className="small-img-wrapper">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
                alt="Фрагмент фасада с глубокими проёмами"
                className="img-wide"
              />
            </div>
          </div>
        </section>

        <div id="projects">
          {PROJECTS.map((p, i) => (
            <section key={p.name} className={`projects-section ${i % 2 ? 'flip' : ''}`}>
              <div className="project-col-left">
                <img src={p.small} alt={p.alt} className="project-img-1" />
                <div className="project-info">
                  <h2>{p.name}</h2>
                  <p>{p.text}</p>
                  <dl className="project-meta">
                    {p.meta.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href="#contact" className="text-link">Запросить презентацию</a>
                </div>
              </div>
              <div className="project-col-right">
                <img src={p.large} alt={`${p.alt}, общий вид`} className="project-img-2" />
              </div>
            </section>
          ))}
        </div>

        <section id="services" className="dark-showcase">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80"
            alt=""
          />
          <div className="dark-content">
            <h2>Как мы работаем</h2>
            <ol className="stages">
              {STAGES.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-intro">
            <h2>Расскажите о задаче</h2>
            <p>
              Опишите объект, сроки и примерный бюджет. Ответим на почту или в мессенджере и
              предложим время для встречи.
            </p>
            <a href={`mailto:${EMAIL}`} className="text-link">{EMAIL}</a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Имя
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Телефон или Telegram
              <input name="contact" type="text" required />
            </label>
            <label>
              О проекте
              <textarea name="message" rows="4" required />
            </label>
            <button type="submit" className="submit-btn">Отправить заявку</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div>FORMA Studio, 2026</div>
        <div>{EMAIL}</div>
      </footer>
    </>
  );
}