import { useRef, useState } from 'react';
import { HOME_SECTION_IDS } from '../../../data/navigation';
import ProfilePicture from '../../../assets/images/profile_picture.png';
import { ProfileImageModal } from './ProfileImageModal';
import './information-about-me.css';
import { ContactLinks } from '../../shared/ContactLinks';

const PROFILE_PICTURE_ALT = 'Портрет Екатерины Постой';

export const InformationAboutMe = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const imageTriggerRef = useRef<HTMLButtonElement>(null);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section id={HOME_SECTION_IDS.about} tabIndex={-1} className="information-about-me" aria-labelledby="profile-title">
      <h1 className="information-about-me__title text-block__xl" id="profile-title">
        <span className="title-part1">
          Екатерина <br />
          Постой – <br />
          Brand Designer &nbsp;
        </span>
        <span className="title-part2 text-color-purple">
          with <br />
          an artistic background
        </span>
      </h1>
      <button
        aria-label="Открыть фото профиля Екатерины Постой"
        className="img-cell"
        onClick={handleOpenModal}
        ref={imageTriggerRef}
        type="button"
      >
        <img src={ProfilePicture} width={600} height={600} alt={PROFILE_PICTURE_ALT} />
      </button>
      <p className="information-about-me__description text-block__l">
        Разрабатываю визуальную систему бренда: логотип,гайдлайн, макеты
      </p>
      <ContactLinks />
      <ProfileImageModal
        alt={PROFILE_PICTURE_ALT}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        returnFocusRef={imageTriggerRef}
        src={ProfilePicture}
      />
    </section>
  );
};
