import './culture-of-work.css';

export const CultureOfWork = () => {
  return (
    <section className="culture-of-work" aria-labelledby="culture-title">
      <div className="part1_of_culture">
        <h2 className="principles-card text-block__xl" id="culture-title">Культура работы</h2>
        <p className="principles-card text-block__m">
          Живой интерес к трендам в дизайне, digital, развитию и всему новому
        </p>
        <p className="principles-card text-block__m">Способность челленджить собственные решения и решения коллег</p>
        <p className="principles-card text-block__m">Умение слушать, вести диалог и аргументировать свои решения</p>
      </div>
      <div className="part2_of_culture">
        <p className="principles-card text-block__m">
          Комфортная и эффективная работа как в команде, так и самостоятельно
        </p>
        <p className="principles-card text-block__m">
          Ответственность в сроках и способность довести идею до реализации
        </p>
        <p className="principles-card text-block__m">
          Сначала исследую бизнес-задачу, аудиторию, конкурентов и смыслы бренда - и только потом перехожу к эскизам. Такой подход помогает создать айдентику, которая реально работает на цели клиента, а не просто выглядит эффектно.
        </p>
      </div>
    </section>
  );
};
