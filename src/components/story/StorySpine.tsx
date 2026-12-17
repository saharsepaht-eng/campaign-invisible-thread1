import { useEffect, useMemo, useState } from 'react';

type Point = { id: string; x: number; y: number };
type Geometry = { width: number; height: number; points: Point[]; progress: number };

const routeIds = ['home', 'notification', 'characters', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 'ending', 'references'];

export function StorySpine() {
  const [geometry, setGeometry] = useState<Geometry>({ width: 0, height: 0, points: [], progress: 0 });

  useEffect(() => {
    const main = document.querySelector<HTMLElement>('main.story-main');
    if (!main) return;
    let frame = 0;

    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = main.clientWidth;
        const height = main.scrollHeight;
        const mobile = width < 760;
        const spineX = mobile ? width - 12 : width - 29;
        const points = routeIds.flatMap((id, index) => {
          const section = document.getElementById(id);
          if (!section) return [];
          const top = section.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop;
          return [{
            id,
            x: spineX + (index % 3 === 1 ? -2 : index % 3 === 2 ? 2 : 0),
            y: Math.max(20, top + Math.min(150, Math.max(58, section.offsetHeight * 0.18))),
          }];
        });
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
        setGeometry({ width, height, points, progress });
      });
    };

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      setGeometry((current) => ({ ...current, progress }));
    };

    measure();
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('load', measure, { once: true });
    window.addEventListener('scroll', updateProgress, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(main);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  const route = useMemo(() => {
    const { points } = geometry;
    if (!points.length) return '';
    let path = `M ${points[0].x} ${Math.max(8, points[0].y - 90)}`;
    points.forEach((point, index) => {
      const next = points[index + 1];
      path += ` L ${point.x} ${point.y}`;
      if (next) {
        const middle = (point.y + next.y) / 2;
        path += ` C ${point.x + 5} ${middle - 22}, ${next.x - 5} ${middle + 22}, ${next.x} ${next.y}`;
      }
    });
    return path;
  }, [geometry.points]);

  if (!geometry.width || !geometry.height) return null;
  const branchLength = geometry.width < 760 ? 18 : 80;

  return (
    <svg
      className="master-thread"
      aria-hidden="true"
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="threadGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bd806b" />
          <stop offset="42%" stopColor="#9baeb7" />
          <stop offset="76%" stopColor="#bd806b" />
          <stop offset="100%" stopColor="#9baeb7" />
        </linearGradient>
      </defs>
      <path
        className="thread-path"
        d={route}
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - geometry.progress}
      />
      {geometry.points.map((point) => {
        const endX = Math.max(8, point.x - branchLength);
        return (
          <g key={point.id}>
            <path className="thread-branch" d={`M ${point.x} ${point.y} C ${point.x - 16} ${point.y - 5}, ${endX + 20} ${point.y + 5}, ${endX} ${point.y}`} />
            <circle className="thread-node" cx={point.x} cy={point.y} r="5.1" />
            <circle className="thread-node-core" cx={point.x} cy={point.y} r="1.7" />
          </g>
        );
      })}
    </svg>
  );
}
