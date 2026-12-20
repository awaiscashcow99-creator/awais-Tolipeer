import { useCallback, useEffect, useState } from 'react';
import { BackHandler } from 'react-native';
import * as S from './screens';

export type Route =
  | { name: 'home' }
  | { name: 'about' }
  | { name: 'skills' }
  | { name: 'projects' }
  | { name: 'project'; id: string }
  | { name: 'experience' }
  | { name: 'job'; id: string }
  | { name: 'education' }
  | { name: 'contact' };

// A small stack navigator: tapping a section pushes a screen,
// Back (button or Android hardware back) pops it.
export function Navigator() {
  const [stack, setStack] = useState<Route[]>([{ name: 'home' }]);
  const go = useCallback((r: Route) => setStack((s) => [...s, r]), []);
  const back = useCallback(() => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)), []);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) {
        back();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [stack.length, back]);

  const route = stack[stack.length - 1];
  const nav = { go, back };
  switch (route.name) {
    case 'home': return <S.HomeScreen {...nav} />;
    case 'about': return <S.AboutScreen {...nav} />;
    case 'skills': return <S.SkillsScreen {...nav} />;
    case 'projects': return <S.ProjectsScreen {...nav} />;
    case 'project': return <S.ProjectDetailScreen {...nav} id={route.id} />;
    case 'experience': return <S.ExperienceScreen {...nav} />;
    case 'job': return <S.JobDetailScreen {...nav} id={route.id} />;
    case 'education': return <S.EducationScreen {...nav} />;
    case 'contact': return <S.ContactScreen {...nav} />;
  }
}
