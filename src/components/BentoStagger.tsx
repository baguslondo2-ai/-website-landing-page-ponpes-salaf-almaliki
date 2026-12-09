import { createContext, useContext, type ReactNode } from 'react';
import { EmeraldParallaxPlate } from './EmeraldParallaxPlate';

const BentoRevealContext = createContext<boolean>(true);

export function BentoRevealProvider({
  revealed,
  children,
}: {
  revealed: boolean;
  children: ReactNode;
}) {
  return (
    <BentoRevealContext.Provider value={revealed}>
      {children}
    </BentoRevealContext.Provider>
  );
}

export type BentoDelayClass = 'delay-0' | 'delay-75' | 'delay-150' | 'delay-200' | 'delay-300';

interface BentoStaggerProps {
  delay?: BentoDelayClass;
  className?: string;
  layered?: boolean;
  plateRoundedClass?: string;
  children: ReactNode;
}

export function BentoStagger({
  delay = 'delay-75',
  className = '',
  layered = true,
  plateRoundedClass = 'rounded-[1.85rem]',
  children,
}: BentoStaggerProps) {
  const revealed = useContext(BentoRevealContext);

  return (
    <div
      className={`relative isolate transition-[transform,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${delay} ${
        revealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`}
    >
      {layered && <EmeraldParallaxPlate roundedClass={plateRoundedClass} />}
      {children}
    </div>
  );
}
