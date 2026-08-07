import { animate } from "animejs";
import { useEffect, useRef } from "react";

function IntroAnimation() {
  const textRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !textRef.current) return;

    const frases = ["Humanity is dead", "Hell Is Full", "Blood Is Fuel"];
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    async function intro(array) {
      for (let i = 0; i < array.length; i++) {
        await animate(textRef.current, {
          opacity: 1,
          duration: 0,
          ease: "inOut",
        });
        textRef.current.textContent = array[i].toUpperCase();
        await animate(textRef.current, {
          opacity: 0,
          duration: 2500,
          ease: "inBack",
        });
        await wait(1500);
      }

      await animate(containerRef.current, {
        opacity: 0,
        scale: [1, 0],
        duration: 250,
        ease: "in(2)",
      });
      containerRef.style.display = "none";
    }

    intro(frases);
  }, []);
  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 bg-black flex items-center justify-center z-[99]"
      >
        <span
          ref={textRef}
          className="text-blood font-sans text-4xl md:text-6xl tracking-widest block  z-[100]"
        ></span>
      </div>
    </>
  );
}

export default IntroAnimation;
