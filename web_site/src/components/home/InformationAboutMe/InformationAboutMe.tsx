import { useRef, useState } from 'react';
import ProfilePicture from '../../../assets/images/profile_picture.png';
import { ProfileImageModal } from './ProfileImageModal';
import './information-about-me.css';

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
    <section className="information-about-me" aria-labelledby="profile-title">
      <h1 className="text-cell text-block__xl" id="profile-title">
        <span className="title-part1">
          Екатерина <br />
          Постой – <br />
          UX/UI Designer &nbsp;
        </span>
        <span className="title-part2 text-color-purple">
          with <br />
          an artistic background
        </span>
      </h1>
      <button
        aria-label="Открыть фото профиля Екатерины Постой"
        className="text-cell img-cell"
        onClick={handleOpenModal}
        ref={imageTriggerRef}
        type="button"
      >
        <img src={ProfilePicture} alt={PROFILE_PICTURE_ALT} />
      </button>
      <p className="text-cell text-block__l">
        Разрабатываю лендинги, корпоративные <br />
        сайты, а также айдентику
      </p>
      <a
        className="bottom text-cell text-block__s"
        href="https://t.me/Kat_postoi"
        target="_blank"
        rel="noreferrer noopener"
      >
        Telegram @Kat_postoi
      </a>
      <a
        className="bottom text-cell text-block__s"
        href="https://www.behance.net/dc97db2b"
        target="_blank"
        rel="noreferrer noopener"
      >
        Behance @Ekaterina_Postoi
      </a>
      <a className="bottom text-cell text-block__s" href="mailto:katpostoy@gmail.com">katpostoy@gmail.com</a>
      <p className="text-cell text-block__s"><time dateTime="2018">2018</time>-<time dateTime="2026">2026</time></p>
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
