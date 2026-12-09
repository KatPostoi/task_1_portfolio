import './footer.css';

export const Footer = () => {
  return (
    <section className="footer" aria-labelledby="process-notes-title">
      <h2 className="text-block__xl" id="process-notes-title">Информация о ходе работы</h2>
      <div className="results-list">
        <p className="results-text-cell text-block__m">Нейросети: OpenAI Codex, Perplexity AI, Алиса AI</p>
        <p className="results-text-cell text-block__m">Время выполнения - 3 дня</p>
        <p className="results-text-cell text-block__m">
          Реализованный функционал на JavaScript: модальное окно изображения, кнопка прокрутки страницы наверх,
          горизонтальный scroll-driven таймлайн, интерактивные внешние ссылки и базовая клиентская маршрутизация.
        </p>
      </div>
    </section>
  );
};
