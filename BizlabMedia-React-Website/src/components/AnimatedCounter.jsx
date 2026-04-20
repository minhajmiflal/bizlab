import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const AnimatedCounter = ({ value, suffix = '%' }) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    const state = { count: 0 };

    const tween = gsap.to(state, {
      count: value,
      duration: 1.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 88%',
        once: true,
      },
      onUpdate: () => {
        element.textContent = `${Math.round(state.count)}${suffix}`;
      },
    });

    return () => {
      tween.kill();
    };
  }, [value, suffix]);

  return <strong ref={ref}>0{suffix}</strong>;
};

export default AnimatedCounter;
