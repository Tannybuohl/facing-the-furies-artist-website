import React, { useEffect, useState, useRef } from 'react';

interface CountUpNumberProps {
  value: string;
  className?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({ value, className = '' }) => {
  const [displayValue, setDisplayValue] = useState<string>("0");
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (value === "Unknown" || isNaN(Number(value))) {
      setDisplayValue(value);
      return;
    }

    const target = parseInt(value, 10);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 1200;
          const stepTime = Math.abs(Math.floor(duration / target));
          
          const timer = setInterval(() => {
            start += Math.ceil(target / 30);
            if (start >= target) {
              setDisplayValue(target.toString());
              clearInterval(timer);
            } else {
              setDisplayValue(start.toString());
            }
          }, Math.max(stepTime, 20));
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [value, hasAnimated]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
};
