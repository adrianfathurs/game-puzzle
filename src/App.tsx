import { HashRouter, Route, Routes } from 'react-router-dom';
import { GameSessionProvider } from '@/context/GameSessionContext';
import { SoundProvider } from '@/context/SoundContext';
import { MainHubPage } from '@/pages/MainHubPage';
import { PuzzleSetupPage } from '@/pages/PuzzleSetupPage';
import { PuzzleGamePage } from '@/pages/PuzzleGamePage';
import { QuizPage } from '@/pages/QuizPage';
import { ResultsPage } from '@/pages/ResultsPage';

/** App shell: session provider + routes (hash router for GitHub Pages). */
export default function App() {
  return (
    <SoundProvider>
      <GameSessionProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<MainHubPage />} />
          <Route path="/setup" element={<PuzzleSetupPage />} />
          <Route path="/play" element={<PuzzleGamePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="*" element={<MainHubPage />} />
        </Routes>
      </HashRouter>
      </GameSessionProvider>
    </SoundProvider>
  );
}
