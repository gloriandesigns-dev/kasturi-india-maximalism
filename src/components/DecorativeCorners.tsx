import React, { useEffect, useState } from 'react';

const leftImages = [
  "https://www.dropbox.com/scl/fi/3nomupbbxw0igrjrrx6eo/location-flowers.webp?rlkey=sucoygsk0vv3q68070zd282gb&st=qe41g0ll&raw=1",
  "https://www.dropbox.com/scl/fi/eu80qa4f8ro2jzxgklfe1/Group_147_1.webp?rlkey=vzhid5e26h07o4sjwctws147t&st=6kx35qql&raw=1",
  "https://www.dropbox.com/scl/fi/21siqn76wszqce32sdpqq/Shop-all_1.webp?rlkey=tquf5j3rpgcl9nvcbej3303l8&st=iisk7am7&raw=1",
  "https://www.dropbox.com/scl/fi/ks6538jc85d4pcxs1nm61/Group_185_1.webp?rlkey=klbbgqte7r4puhi21o92qqmog&st=bucm6t3p&raw=1"
];

const rightImages = [
  "https://www.dropbox.com/scl/fi/xbypon5q7uwp8v371b2ax/Vanilla_flower_asset3.webp?rlkey=twrqubxzji3iycwpchbvgeuyo&st=n3cayc7d&raw=1",
  "https://www.dropbox.com/scl/fi/ay7w969yewwcr3qg29etx/f1.webp?rlkey=btiqp7b7fpc2s0wozbq7j5hq4&st=513bhgyf&raw=1",
  "https://www.dropbox.com/scl/fi/ru4nxk7cyt8ohl0hadydv/f4.avif?rlkey=ksekvo4d1l5a9zuacl7hogaoz&st=4uerphi7&raw=1",
  "https://www.dropbox.com/scl/fi/ttqbu3ja6jov6l6b9hzvp/f3.webp?rlkey=orqw8i3l3uvfqut62bcs6o90z&st=dhcqs7n3&raw=1"
];

interface CornerElement {
  position: string;
  src: string;
}

interface DecorativeCornersProps {
  exclude?: string[];
}

const DEFAULT_EXCLUDE: string[] = [];

export default function DecorativeCorners({ exclude = DEFAULT_EXCLUDE }: DecorativeCornersProps) {
  const [corners, setCorners] = useState<CornerElement[]>([]);

  useEffect(() => {
    const allCorners = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
    
    // Filter out excluded corners
    const availableCorners = allCorners.filter(c => !exclude.includes(c));
    
    // Randomly select 1 to 3 corners from the available ones
    const numCorners = Math.min(Math.floor(Math.random() * 3) + 1, availableCorners.length);
    const shuffledCorners = availableCorners.sort(() => 0.5 - Math.random()).slice(0, numCorners);

    const selected = shuffledCorners.map(corner => {
      const isLeft = corner.includes('left');
      const imgArray = isLeft ? leftImages : rightImages;
      const randomImg = imgArray[Math.floor(Math.random() * imgArray.length)];
      return { position: corner, src: randomImg };
    });

    setCorners(selected);
  }, [exclude.join(',')]); // Use joined string to ensure value-based comparison

  return (
    <>
      {corners.map((corner, i) => {
        let positionClasses = "";
        switch(corner.position) {
          case 'top-left': positionClasses = "top-0 left-0 -translate-x-4 -translate-y-4 md:-translate-x-8 md:-translate-y-8"; break;
          case 'top-right': positionClasses = "top-0 right-0 translate-x-4 -translate-y-4 md:translate-x-8 md:-translate-y-8"; break;
          case 'bottom-left': positionClasses = "bottom-0 left-0 -translate-x-4 translate-y-4 md:-translate-x-8 md:translate-y-8"; break;
          case 'bottom-right': positionClasses = "bottom-0 right-0 translate-x-4 translate-y-4 md:translate-x-8 md:translate-y-8"; break;
        }
        return (
          <img 
            key={i} 
            src={corner.src} 
            alt="Decorative Element" 
            className={`absolute z-20 w-24 md:w-32 lg:w-48 pointer-events-none object-contain ${positionClasses}`} 
          />
        );
      })}
    </>
  );
}
