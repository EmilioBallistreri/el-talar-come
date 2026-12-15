import React from 'react';

/**
 * Minimalist, formal ambient background with gentle GPU-accelerated motion.
 * Warm alabaster-stone canvas, slow-breathing terracotta/sage/champagne light fields,
 * and a delicate architectural dot grid. Respects prefers-reduced-motion.
 */
export const AmbientBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-gradient-to-br from-[#F6F3EC] via-[#EFEAE0] to-[#F4EFE6]"
    >
      {/* Warm Terracotta / Sierra Sunset Glow (Top-Left) */}
      <div
        className="ambient-orb-1 absolute -top-[18%] -left-[12%] w-[72vw] h-[72vw] max-w-[780px] max-h-[780px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(196, 132, 86, 0.24) 0%, rgba(212, 163, 115, 0.12) 45%, rgba(243, 239, 231, 0) 75%)',
        }}
      />

      {/* Muted Sierra Olive / Sage Mist (Right / Center) */}
      <div
        className="ambient-orb-2 absolute top-[22%] -right-[16%] w-[68vw] h-[68vw] max-w-[740px] max-h-[740px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(122, 140, 120, 0.2) 0%, rgba(154, 168, 150, 0.1) 48%, rgba(243, 239, 231, 0) 76%)',
        }}
      />

      {/* Warm Champagne / Sand Light (Bottom-Left) */}
      <div
        className="ambient-orb-3 absolute -bottom-[22%] left-[12%] w-[70vw] h-[70vw] max-w-[760px] max-h-[760px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(210, 174, 130, 0.24) 0%, rgba(226, 204, 174, 0.12) 50%, rgba(243, 239, 231, 0) 76%)',
        }}
      />

      {/* Subtle silk diagonal sheen */}
      <div
        className="ambient-sweep absolute inset-[-20%]"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.42) 50%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* Delicate architectural dot grid */}
      <div className="ambient-dot-grid absolute inset-0 opacity-75" />
    </div>
  );
};
