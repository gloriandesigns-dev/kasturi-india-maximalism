import React from 'react';

export default function TruckSection() {
  return (
    <section className="relative w-full z-30 overflow-hidden bg-black">
      <video
        src="https://www.dropbox.com/scl/fi/kl9ynazkrqqji9xgqd0au/Comp-1-1.mp4?rlkey=j689amuueo6n74rum7yuzlu0q&st=pski2d95&raw=1"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto object-cover pointer-events-none"
      />
    </section>
  );
}
