import { useEffect, useState } from 'react';

import { projects as localProjects, type Project } from '@/data/projects';
import { getProjects } from '@/lib/api';

// Projects intentionally not shown on the portfolio (the API may still return them).
const HIDDEN_PROJECT_IDS = new Set(['sevone-automation', 'telecom-db-migration', 'gitops-platform']);

const visible = (list: Project[]) => list.filter((p) => !HIDDEN_PROJECT_IDS.has(p.id));

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(localProjects);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<'api' | 'local'>('local');

  useEffect(() => {
    let alive = true;
    getProjects().then((r) => {
      if (!alive) return;
      setProjects(visible(r.projects));
      setSource(r.source);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  return { projects, loading, source };
}
