import { motion } from "framer-motion";

const spinTransition = {
  repeat: Infinity,
  ease: "linear",
  duration: 1.8,
};

export default function LoadingScreen() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center font-sans relative overflow-hidden">
      {/* Blobs lumineux */}
      <div
        style={{
          position: "absolute",
          left: "-10vw",
          top: "10vh",
          width: "40vw",
          height: "40vw",
          background: "radial-gradient(circle, #F7B26733 0%, transparent 80%)",
          zIndex: 0,
          pointerEvents: "none",
          filter: "blur(8px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "-12vw",
          bottom: "-8vw",
          width: "38vw",
          height: "38vw",
          background: "radial-gradient(circle, #34D39933 0%, transparent 80%)",
          zIndex: 0,
          pointerEvents: "none",
          filter: "blur(8px)",
        }}
      />
      {/* Motif géométrique SVG (points) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          opacity: 0.04,
          backgroundImage: `url('data:image/svg+xml;utf8,<svg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'><circle cx=\'20\' cy=\'20\' r=\'1.5\' fill=\'%23F7B267\'/></svg>')`,
          backgroundRepeat: "repeat",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Grand motif islamique SVG (étoile à 8 branches) */}
      {/* (SUPPRIMÉ à la demande de l’utilisateur) */}
      {/* Logo + spinner */}
      <div
        className="relative flex flex-col items-center justify-center z-10"
        style={{ minHeight: 320 }}
      >
        <div
          className="relative flex items-center justify-center"
          style={{ width: 160, height: 160 }}
        >
          <motion.div
            className="absolute left-0 top-0"
            style={{ width: 160, height: 160, zIndex: 1 }}
            animate={{ rotate: 360 }}
            transition={spinTransition}
          >
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#F7B267"
                strokeWidth="8"
                fill="none"
                opacity="0.18"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#F7B267"
                strokeWidth="8"
                fill="none"
                strokeDasharray="60 180"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
          <img
            src="/etnalogo.png"
            alt="Logo "
            className="w-32 h-32 object-contain rounded-full shadow-2xl border-4 border-white/10 bg-white/10 relative z-10"
            style={{ boxShadow: "0 8px 32px 0 #F7B26744" }}
          />
        </div>
        <div className="mt-8 text-xl font-bold">Chargement…</div>
      </div>
    </div>
  );
}
