import './not-found-page.css';

export const NotFoundPage = () => {
  return (
    <main className="not-found-page">
      <title>Страница не найдена — Екатерина Постой</title>
      <meta name="description" content="Такой страницы нет. Вернитесь на главную страницу портфолио Екатерины Постой." />
      <h1 className="not-found-page__title">Страница не найдена</h1>
      <p className="not-found-page__description">Возможно, ссылка устарела или в адресе есть опечатка.</p>
      <a className="not-found-page__link" href="/">← На главную</a>
    </main>
  );
};
