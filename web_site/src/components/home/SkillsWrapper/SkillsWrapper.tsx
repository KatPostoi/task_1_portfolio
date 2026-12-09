import { Fragment } from 'react';
import './skills-wrapper.css';

const skillGroups = [
  {
    label: 'Основные инструменты',
    items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Adobe After Effects'],
  },
  {
    label: 'Дополнительные инструменты',
    items: ['Blender 3D', 'ZBrush'],
  },
];

export const SkillsWrapper = () => {
  return (
    <section className="skills-wrapper" aria-labelledby="skills-title">
      <h2 className="skills-title text-block__xl" id="skills-title">Технические навыки</h2>
      <div className="skills-list">
        {skillGroups.map((group, index) => (
          <Fragment key={group.label}>
            {index > 0 ? (
              <p className="text-block__xl skills-list_text-decorate skills-list__separator" aria-hidden="true">+</p>
            ) : null}
            <ul className="skills-list__group" aria-label={group.label}>
              {group.items.map((skill) => (
                <li className="text-block__m skills-list_text-decorate" key={skill}>{skill}</li>
              ))}
            </ul>
          </Fragment>
        ))}
      </div>
    </section>
  );
};
