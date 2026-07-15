import { useEffect, useState, useRef } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

export function useMousePosition(lerpTarget: number = 0.1) {
  const [position, setPosition] = useState<MousePosition>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const targetPosition = useRef<MousePosition>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const currentPosition = useRef<MousePosition>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const requestRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      targetPosition.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', updateMousePosition);

    const animate = () => {
      // Lerp logic for smooth easing with inertia
      currentPosition.current.x += (targetPosition.current.x - currentPosition.current.x) * lerpTarget;
      currentPosition.current.y += (targetPosition.current.y - currentPosition.current.y) * lerpTarget;
      
      setPosition({ x: currentPosition.current.x, y: currentPosition.current.y });
      
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [lerpTarget]);

  return position;
}
