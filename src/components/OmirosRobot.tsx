import omirosRobot from "@/assets/omiros-robot.png";

/**
 * 3D-feeling rotating Omiros mascot.
 *
 * Trick: a single 2D image can't truly show its back. To make the spin feel
 * volumetric we combine:
 *   - perspective on the wrapper
 *   - rotateY 0 -> 360 keyframes
 *   - scaleX squashes to 0 at 90deg / 270deg (the "edge" of the turn)
 *   - brightness dips on the back half (simulated lighting)
 *   - subtle translateY bob
 * The result reads as a solid object turning in space, not a flat sprite.
 */
export const OmirosRobot = () => {
  return (
    <div
      className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80 animate-fade-in"
      style={{ perspective: "1200px", perspectiveOrigin: "50% 40%" }}
    >
      {/* Soft glow halo */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-[radial-gradient(circle,hsl(354_90%_55%/0.35),transparent_70%)] blur-2xl"
      />
      {/* Ground shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-12 bottom-2 h-5 rounded-[50%] bg-black/45 blur-xl"
      />

      <div
        className="omiros-spin"
        style={{ transformStyle: "preserve-3d", willChange: "transform, filter" }}
      >
        <img
          src={omirosRobot}
          alt="Omiros AI robot mascot in a red OMIROS t-shirt"
          width={1024}
          height={1024}
          loading="lazy"
          className="h-72 w-72 object-contain drop-shadow-[0_20px_45px_hsl(354_90%_45%/0.55)] sm:h-80 sm:w-80"
        />
      </div>

      <style>{`
        @keyframes omiros-spin-3d {
          0%   { transform: rotateY(0deg)   scaleX(1);    filter: brightness(1) saturate(1); }
          25%  { transform: rotateY(90deg)  scaleX(0.04); filter: brightness(0.55) saturate(0.85); }
          50%  { transform: rotateY(180deg) scaleX(1);    filter: brightness(0.78) saturate(0.9); }
          75%  { transform: rotateY(270deg) scaleX(0.04); filter: brightness(0.55) saturate(0.85); }
          100% { transform: rotateY(360deg) scaleX(1);    filter: brightness(1) saturate(1); }
        }
        @keyframes omiros-bob {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-10px); }
        }
        .omiros-spin {
          animation:
            omiros-spin-3d 7s cubic-bezier(0.45, 0, 0.55, 1) infinite,
            omiros-bob 4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .omiros-spin { animation: none; }
        }
      `}</style>
    </div>
  );
};

export default OmirosRobot;
