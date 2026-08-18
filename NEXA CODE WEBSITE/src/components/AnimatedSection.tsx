import { useEffect, useRef, ReactNode, CSSProperties } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'fadeIn';
  delay?: number;
  threshold?: number;
  style?: CSSProperties;
  as?: string;
}

export default function AnimatedSection({
  children,
  className = '',
  animation = 'fadeUp',
  delay = 0,
  threshold = 0.1,
  style,
  as: Tag = 'div',
}: AnimatedSectionProps) {
  const ref = useRef<HTMLElement | null>(null);

  const animClass =
    animation === 'fadeUp' ? 'reveal' :
    animation === 'fadeLeft' ? 'reveal-left' :
    animation === 'fadeRight' ? 'reveal-right' :
    'reveal';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, threshold]);

  const Component = Tag as any;

  return (
    <Component
      ref={ref}
      className={`${animClass} ${className}`}
      style={style}
    >
      {children}
    </Component>
  );
}
