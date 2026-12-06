import { useState, useEffect, useRef } from "react";
import { animate } from "animejs";
import SmileOSWindow from "./SmileOSWindow";
import SmileOSButton from "./SmileOSButton";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  PanelRightOpen,
} from "lucide-react";

// Assets images
import ROBOT from "../assets/img/portraits/ROBOT.png";
import ROSSO from "../assets/img/portraits/ROSSO.jpg";
import WAR from "../assets/img/portraits/WAR.jpg";

// Assets Songs
import ROBOT_SONG from "../assets/songs/LIGHT.m4a";
import ROSSO_SONG from "../assets/songs/ROSSO.m4a";
import WAR_SONG from "../assets/songs/WAR.m4a";

function MusicPlayer() {
  const themes = [
    {
      src: ROBOT.src,
      title: "Do Robots Sleep of Electrical Sheep?",
      author: "Hakita",
      song: ROBOT_SONG,
    },
    {
      src: ROSSO.src,
      title: "Tenebre Rosso Sangue",
      author: "Instrumental: Hakita | Cover: Muses Mires",
      song: ROSSO_SONG,
    },
    {
      src: WAR.src,
      title: "War Without Reason",
      author: "Instrumental: Hakita | Cover: Eggs Toast.",
      song: WAR_SONG,
    },
  ];

  // States
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(themes[0]);
  const [trackProgress, setTrackProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // References
  const audioRef = useRef(null);
  const panelRef = useRef(null);
  const panelWidth = useRef(0);
  const dragStartX = useRef(0);
  const currentX = useRef(0);

  // 1. Posicionar el panel cerrado al cargar
  useEffect(() => {
    if (panelRef.current) {
      panelWidth.current = panelRef.current.offsetWidth;
      panelRef.current.style.transform = `translateX(${panelWidth.current}px)`;
    }
  }, []);

  // 2. Intentar reproducir al iniciar la web (con respaldo al primer clic/tecla)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startAudio = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          window.removeEventListener("pointerdown", startAudio);
          window.removeEventListener("keydown", startAudio);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    };

    startAudio();

    window.addEventListener("pointerdown", startAudio);
    window.addEventListener("keydown", startAudio);

    return () => {
      window.removeEventListener("pointerdown", startAudio);
      window.removeEventListener("keydown", startAudio);
    };
  }, []);

  // 3. Mantener reproducción al cambiar de canción
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play();
    }
  }, [currentTrack]);

  // Functions - Reproductor
  const handleTimeUpdate = () => {
    const current = audioRef.current.currentTime;
    const duration = audioRef.current.duration;
    if (duration) {
      setTrackProgress((current / duration) * 100);
    }
  };

  const handleProgressChange = (e) => {
    const newPercent = e.target.value;
    setTrackProgress(newPercent);

    const duration = audioRef.current.duration;
    if (duration) {
      audioRef.current.currentTime = (newPercent / 100) * duration;
    }
  };

  const toggleIsPlaying = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skipSongForward = () => {
    const index = themes.findIndex((t) => t.title === currentTrack.title);
    const nextIndex = (index + 1) % themes.length;
    setCurrentTrack(themes[nextIndex]);
    setTrackProgress(0);
  };

  const skipSongBackward = () => {
    const index = themes.findIndex((t) => t.title === currentTrack.title);
    const prevIndex = (index - 1 + themes.length) % themes.length;
    setCurrentTrack(themes[prevIndex]);
    setTrackProgress(0);
  };

  // Functions - MenuToggle & Drag
  const snapTo = (open) => {
    setIsOpen(open);
    animate(panelRef.current, {
      translateX: open ? 0 : panelWidth.current,
      duration: 350,
      ease: "out(3)",
    });
  };

  const handlePointerDown = (e) => {
    // Evita iniciar el arrastre si el usuario está moviendo la barra de progreso
    if (e.target.tagName === "INPUT") return;

    setIsDragging(true);
    dragStartX.current = e.clientX;
    panelWidth.current = panelRef.current.offsetWidth;
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!isDragging) return;

      const delta = e.clientX - dragStartX.current;
      const base = isOpen ? 0 : panelWidth.current;
      const next = Math.min(Math.max(base + delta, 0), panelWidth.current);
      currentX.current = next;
      panelRef.current.style.transform = `translateX(${next}px)`;
    };

    const handlePointerUp = () => {
      if (!isDragging) return;
      setIsDragging(false);

      const threshold = panelWidth.current * 0.4;
      const shouldOpen = currentX.current < threshold;
      snapTo(shouldOpen);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging, isOpen]);

  return (
    <>
      <button
        onClick={() => snapTo(true)}
        className={`fixed top-4 right-4 z-50 bg-zinc-800 border-4 border-black rounded-lg p-2 text-white hover:bg-zinc-700 cursor-pointer transition-opacity duration-300 ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <PanelRightOpen className="w-5 h-5" />
      </button>

      <div
        ref={panelRef}
        style={{ transform: "translateX(100%)" }}
        className="fixed top-1/2 -translate-y-1/2 right-4 select-none z-40 w-full max-w-sm cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
      >
        <SmileOSWindow
          title="Music Player"
          version="0.1"
          main_style="p-2 flex flex-col justify-center items-center"
        >
          <img
            className="w-full max-w-70 h-full max-h-64 mb-2 border-t-2 border-t-black border-2 border-r-3 border-r-zinc-500 border-b-3 border-b-zinc-500 object-cover"
            src={currentTrack.src}
            alt="Music Player Display Image"
          />
          <audio
            ref={audioRef}
            src={currentTrack.song}
            onTimeUpdate={handleTimeUpdate}
            onEnded={skipSongForward}
          />
          <SmileOSWindow
            title=""
            version=""
            main_window={false}
            main_style="flex flex-col justify-center align-center bg-black p-3 text-white"
            container_style="w-full"
          >
            {/* Information */}
            <div>
              <h1 className="text-2xl w-full max-w-90 truncate">
                {currentTrack.title}
              </h1>
              <h2>{currentTrack.author}</h2>
              {/* Progress Bar */}
              <div className="my-5">
                <label className="block mb-1">
                  {Math.round(trackProgress)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={trackProgress}
                  onChange={handleProgressChange}
                  className="w-full cursor-pointer"
                />
              </div>
            </div>
            {/* Buttons */}
            <div className="flex flex-row justify-center items-center gap-2">
              <SmileOSButton onClick={skipSongBackward}>
                <SkipBack />
              </SmileOSButton>
              <SmileOSButton onClick={toggleIsPlaying}>
                {isPlaying ? <Pause /> : <Play />}
              </SmileOSButton>
              <SmileOSButton onClick={skipSongForward}>
                <SkipForward />
              </SmileOSButton>
            </div>
          </SmileOSWindow>
        </SmileOSWindow>
      </div>
    </>
  );
}

export default MusicPlayer;
