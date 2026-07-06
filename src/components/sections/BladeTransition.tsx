import React from 'react';

export interface BladesRefs {
  blade1: React.RefObject<HTMLDivElement>;
  blade2: React.RefObject<HTMLDivElement>;
  blade3: React.RefObject<HTMLDivElement>;
}

 interface BladeTransitionProps {
  blades: BladesRefs;
}



export const BladeTransition: React.FC<BladeTransitionProps> = ({ blades }) => {
  return (
    <div className="fixed inset-0 z-[999] pointer-events-none overflow-hidden flex flex-col justify-center">
      <div ref={blades.blade1} className="absolute top-0 left-0 w-[250%] h-[200vh] bg-[#0f172a] -translate-x-full translate-y-full -rotate-45 origin-top-left" />
      <div ref={blades.blade2} className="absolute top-0 left-0 w-[250%] h-[200vh] bg-[#f97316] -translate-x-full translate-y-full -rotate-45 origin-top-left" />
      <div ref={blades.blade3} className="absolute top-0 left-0 w-[250%] h-[200vh] bg-[#f472b6] -translate-x-full translate-y-full -rotate-45 origin-top-left" />
    </div>
  );
};