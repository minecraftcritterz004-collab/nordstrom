import React from 'react';
import {
  Shirt,
  Footprints,
  ShoppingBag
} from 'lucide-react';

const AnimatedBackground = () => {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <Shirt className="absolute top-20 left-10 w-12 h-12 text-black animate-rotate-slow" />
        <Shirt className="absolute top-40 left-20 w-8 h-8 text-black animate-float-spin" />
        <Footprints className="absolute top-32 right-16 w-10 h-10 text-black animate-twinkle" />
        <Footprints className="absolute bottom-40 left-16 w-10 h-10 text-black animate-rotate-reverse" />
        <ShoppingBag className="absolute bottom-60 right-20 w-12 h-12 text-black animate-float-gentle" />
        <Shirt className="absolute top-1/2 left-8 w-8 h-8 text-black animate-rotate-slow" />
        <ShoppingBag className="absolute top-1/3 right-12 w-8 h-8 text-black animate-float-spin" />
      </div>

      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-15">
        <Shirt className="absolute top-24 left-12 w-20 h-20 text-black animate-float-gentle" />
        <ShoppingBag className="absolute top-32 right-16 w-16 h-16 text-black animate-float-gentle" />
        <Footprints className="absolute top-1/3 left-20 w-14 h-14 text-black animate-float-gentle" />
        <Shirt className="absolute top-1/2 right-24 w-16 h-16 text-black animate-float-gentle" />
        <ShoppingBag className="absolute bottom-40 left-16 w-20 h-20 text-black animate-float-gentle" />
        <Footprints className="absolute bottom-32 right-20 w-16 h-16 text-black animate-float-gentle" />
      </div>
    </>
  );
};

export default AnimatedBackground;