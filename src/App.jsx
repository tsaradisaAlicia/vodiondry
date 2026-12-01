import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Heart, Music, Music2, Calendar, Clock, Sparkles } from "lucide-react";

import Envelope from "./components/Envelope";
import Countdown from "./components/Countdown";
import "./App.css";

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  const openInvitation = async () => {
    setIsOpened(true);

    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Lecture audio impossible", error);
      }
    }
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Lecture audio impossible", error);
      }
    }
  };

  return (
    <main className="wedding-page">
      <audio ref={audioRef} src="/music/song.mp3" loop />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.section
            key="envelope"
            className="opening-screen"
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
            transition={{ duration: 0.9, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            <Envelope onOpen={openInvitation} />
          </motion.section>
        ) : (
          <motion.section
            key="invitation"
            className="invitation"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {/* Bouton Musique Flottant */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`music-button ${isPlaying ? "playing" : ""}`}
              onClick={toggleMusic}
              aria-label="Activer ou désactiver la musique"
            >
              {isPlaying ? <Music className="music-icon spin" /> : <Music2 className="music-icon" />}
            </motion.button>

            <div className="invitation-content">
              <div className="corner-decor top-left"></div>
              <div className="corner-decor top-right"></div>
              <div className="corner-decor bottom-left"></div>
              <div className="corner-decor bottom-right"></div>

              {/* Entête */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
              <h1>Nous nous marions</h1>

              <Heart className="heart-icon" />

              <div className="couple-names">
                <span>Dina</span>
                <span className="and">&</span>
                <span>Manda</span>
              </div>

              <img
                src="/images/couple.png"
                alt="Dina et Manda"
                className="couple-photo"
              />

              <p className="invitation-message">
                Le bonheur n'est réel que lorsqu'il est partagé.
                Nous serions heureux de vous compter parmi nous
                pour célébrer notre amour.
              </p>

              <div className="date-section">
                <span className="date-line"></span>
                <h2>26 Décembre 2026</h2>
                <span className="date-line"></span>
              </div>

              <p className="section-title">
                NOTRE GRAND JOUR APPROCHE
              </p>

              <Countdown />

              <div className="event-section">
                <h2>La cérémonie</h2>
                <MapPin />
                <p>15h: Commune Anosy Avaratra</p>
                <p>16h30: Chapelle Don Orion Antsofinondry</p>
                <p> ou EKAR Soavinimerina</p>
              </div>

              <div className="event-section">
                <h2>La réception</h2>
                <MapPin />
                <p>Espace Eldorado Évènements</p>
                <p>Soavinimerina</p>
              </div>

              <a
                className="map-button"
                href="https://www.google.com/maps/search/?api=1&query=Commune+Anosy+Avaratra"
                target="_blank"
                rel="noreferrer"
              />
                <h1 className="header-title">Vodiondrin'i</h1>
              </motion.div>

              {/* Noms du couple */}
              <motion.div
                className="couple-names"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <span>Dina</span>
                <span className="and-symbol">
                  <Heart className="heart-inline" /> & <Heart className="heart-inline" />
                </span>
                <span>Manda</span>
              </motion.div>

              {/* Cadre Photo Luxe */}
              <motion.div
                className="photo-frame-container"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.9 }}
              >
                <div className="photo-frame">
                  <img
                    src="/images/couple.png"
                    alt="Dina et Manda"
                    className="couple-photo"
                  />
                  <div className="photo-glow"></div>
                </div>
              </motion.div>

              {/* Message d'invitation */}
              <motion.p
                className="invitation-message"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                Noho ny fahasoavan'Andriamanitra sy ny fitiavana izay nampiray fo azy ireo, dia faly ny fianakaviana manasa anareo hanotrona sy hitsodrano ny vodiondrin'i Dina sy Manda.
              </motion.p>

              {/* Date */}
              <motion.div
                className="date-badge-wrapper"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0, duration: 0.8 }}
              >
                <div className="date-line"></div>
                <div className="date-box">
                  <Calendar className="date-icon" />
                  <h2>19 Desambra 2026</h2>
                </div>
                <div className="date-line"></div>
              </motion.div>

              {/* Compte à rebours 
              <div className="countdown-wrapper">
                <p className="section-title">
                  <Sparkles className="sparkle-icon" /> EFA HO TONGA NY ANDRO MANANDANJA <Sparkles className="sparkle-icon" />
                </p>
                <Countdown />
              </div>
              */}
              {/* Détails de l'événement */}
              <div className="event-grid">
                <motion.div
                  className="event-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="icon-wrapper">
                    <Clock />
                  </div>
                  <h2>Ny fotoana</h2>
                  <p>Amin'ny 3 ora tolakandro (15:00)</p>
                </motion.div>

                <motion.div
                  className="event-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="icon-wrapper">
                    <MapPin />
                  </div>
                  <h2>Ny toerana</h2>
                  <p>Alasora</p>
                </motion.div>
              </div>

              {/* Pied de page */}
              <footer>
                <div className="footer-divider"></div>
                <p className="footer-thanks">
                  Ny fahatongavanareo dia voninahitra sy fifaliana lehibe ho anay.
                </p>
                <h2 className="footer-signature">Dina & Manda</h2>
                <div className="footer-heart">
                  <Heart fill="#c29b53" color="#c29b53" />
                </div>
              </footer>

            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;