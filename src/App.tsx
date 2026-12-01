import { useEffect, useState } from 'react'
import BumbleLogo from './components/bumbleLogo';
import { RotateCcw, } from 'lucide-react';
import MatchModal from './components/matchModal';
import ChatView from './components/chatView';
import { Toaster } from 'react-hot-toast';
import { ProfileCard } from './components/profileCard';

type AppState = {
  screen: 'profile' |'match' | 'chat';
  messagesShown: number;
};

const storageKey = 'app-state';
const initialState: AppState = { screen: 'profile', messagesShown: 0 };

function App() {
  const [state, setState] = useState<AppState | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    saved ? setState(JSON.parse(saved)) : setState(initialState);
  }, []);

  // Save state whenever it changes.
  useEffect(() => {
    if (state) {
        localStorage.setItem(storageKey, JSON.stringify(state));
    }
  }, [state]);

  // Wait until saved state is loaded so the popup doesn't flash on refresh.
  if (!state) return null;

  function closeMatchModal() {
    setState(current =>
      current
        ? { ...current, screen: 'chat', messagesShown: 1 }
        : current
    );
  }

  function handleSwipeRight() {
    setState(current =>
        current ? { ...current, screen: 'match' } : current
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl h-full flex flex-col text-bumble-ink overflow-hidden">
      <header className="p-4 flex items-center justify-between">
          <BumbleLogo />
          <button
            type="button"
            onClick={() => setState(initialState)}
            aria-label="Replay birthday messages"
            className="min-h-10 px-3 py-1.5 rounded-full border border-[#E6E6EA] hover:bg-[#F5F5F7] text-xs font-semibold text-bumble-ink inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-bumble-ink"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Replay</span>
          </button>
      </header>

      {state.screen === 'profile' && (

      <ProfileCard
          onSwipeRight={handleSwipeRight} 
      />

      )}

      {state.screen === 'match' && (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center bg-bumble-ink/55 backdrop-blur-sm"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeMatchModal();
          }
        }}
      >
        <MatchModal onClose={ closeMatchModal } />
      </div>
      )}

      {state.screen === 'chat' && (
      <main className="flex-1 min-h-0 flex">
          <ChatView
              messagesShown={state.messagesShown}
              onReveal={() =>
                  setState(current =>
                      current
                          ? { ...current, messagesShown: current.messagesShown + 1 }
                          : current
                  )
              }
          />
      </main>
      )}

      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={6}
        toasterId="default"
        toastOptions={{
          className: 'text-sm',
          duration: 2000,
          style: {
            background: 'var(--color-bumble-yellow)',
            borderRadius: '1rem',
          },
        }}
      />

    </div>

  );
}

export default App
