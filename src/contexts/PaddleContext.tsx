import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { initializePaddle, Paddle } from '@paddle/paddle-js';

interface PaddleContextType {
  paddle: Paddle | null;
  isReady: boolean;
}

const PaddleContext = createContext<PaddleContextType>({
  paddle: null,
  isReady: false,
});

export const usePaddle = () => useContext(PaddleContext);

interface PaddleProviderProps {
  children: ReactNode;
}

export function PaddleProvider({ children }: PaddleProviderProps) {
  const [paddle, setPaddle] = useState<Paddle | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const clientToken = import.meta.env.VITE_PADDLE_CLIENT_TOKEN;
    const environment = import.meta.env.VITE_PADDLE_ENVIRONMENT || 'sandbox';

    if (!clientToken) {
      console.error('Paddle client token not configured');
      return;
    }

    initializePaddle({
      environment: environment as 'sandbox' | 'production',
      token: clientToken,
    }).then((paddleInstance) => {
      if (paddleInstance) {
        setPaddle(paddleInstance);
        setIsReady(true);
      }
    }).catch((error) => {
      console.error('Failed to initialize Paddle:', error);
    });
  }, []);

  return (
    <PaddleContext.Provider value={{ paddle, isReady }}>
      {children}
    </PaddleContext.Provider>
  );
}
