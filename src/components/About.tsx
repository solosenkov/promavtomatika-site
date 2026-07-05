import { ArrowRight } from 'lucide-react';
import { principles, workflow } from '../data/siteData';

export function About() {
  return (
    <section className="section section-pad" id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <span className="section-kicker">О компании</span>
          <h2>Мы делаем рабочие цифровые решения без лишней сложности</h2>
          <p>
            Конструкторское бюро ПРОМАВТОМАТИКА — команда разработчиков и консультантов, которая
            помогает компаниям и учреждениям привести цифровую среду в порядок: сайт, заявки, CRM,
            учёт, интеграции и внутренние процессы.
          </p>
          <p>
            Мы начинаем с задач бизнеса, а не с набора модных технологий. Поэтому решения остаются
            понятными для команды, управляемыми для руководителя и готовыми к дальнейшему развитию.
          </p>
          <a className="text-link" href="#contacts">
            Обсудить задачу
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="about-panel">
          <div className="principles">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <div className="principle" key={principle.text}>
                  <Icon size={20} />
                  <span>{principle.text}</span>
                </div>
              );
            })}
          </div>

          <div className="workflow">
            <h3>Как строится работа</h3>
            <ol>
              {workflow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
