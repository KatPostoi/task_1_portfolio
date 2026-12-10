import { ContactLinks } from '../ContactLinks';
import './contacts.css';
import { HOME_SECTION_IDS } from '../../../data/navigation';

export const Contacts = () => (
  <section id={HOME_SECTION_IDS.contacts} tabIndex={-1} className="contacts" aria-labelledby="contacts-title">
    <h2 className="contacts__title text-block__xl" id="contacts-title">Контакты</h2>
    <ContactLinks />
  </section>
);
