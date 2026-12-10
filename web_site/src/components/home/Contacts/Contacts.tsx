import { ContactLinks } from '../../shared/ContactLinks';
import './contacts.css';

export const Contacts = () => (
  <section className="contacts" aria-labelledby="contacts-title">
    <h2 className="contacts__title text-block__xl" id="contacts-title">Контакты</h2>
    <ContactLinks />
  </section>
);
