import React from 'react';

export interface BladesRefs {
  blade1: React.RefObject<HTMLDivElement>;
  blade2: React.RefObject<HTMLDivElement>;
  blade3: React.RefObject<HTMLDivElement>;
}

interface BladeTransitionProps {
  blades: BladesRefs;
}

const BLADE_BASE =
  'absolute top-0 left-0 w-[250%] h-[200vh] -translate-x-full translate-y-full -rotate-45 origin-top-left';

export const BladeTransition: React.FC<BladeTransitionProps> = ({ blades }) => {
  return (
    <div className="fixed inset-0 z-[999] pointer-events-none overflow-hidden flex flex-col justify-center">
      <div ref={blades.blade1} className={`${BLADE_BASE} bg-blue-900`} />
      <div ref={blades.blade2} className={`${BLADE_BASE} bg-blue-700`} />
      <div ref={blades.blade3} className={`${BLADE_BASE} bg-blue-500`} />
    </div>
  );
};
