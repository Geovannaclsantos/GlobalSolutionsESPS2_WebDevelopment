import { useEffect, useRef, useState } from 'react';

export default function IvoBar({ value }) {
  const [width, setWidth] = useState(0);
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setWidth(value); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div className="ibar" ref={ref}>
      <div className="ibar-track">
        <div className="ibar-fill" style={{ width: `${width}%` }} />
      </div>
      <span className="ibar-n">{value}%</span>
    </div>
  );
}
