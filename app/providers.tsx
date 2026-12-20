'use client';

import { NextUIProvider } from '@nextui-org/react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { createContext, useContext, ReactNode } from 'react';

interface ModeContextType {
  mode: 'dev' | 'martech';
  setMode: (mode: 'dev' | 'martech') => void;
  toggleMode: () => void;
  isLoaded: boolean;
}

const ModeContext = createContext<ModeContextType>({
  mode: 'dev',
  setMode: () => {},
  toggleMode: () => {},
  isLoaded: true,
});

export const useMode = () => useContext(ModeContext);

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <NextUIProvider>
      <NextThemesProvider
        attribute="class"
        defaultTheme="dark"
        forcedTheme="dark"
        themes={['dark']}
        enableSystem={false}
        disableTransitionOnChange
      >
        <ModeContext.Provider
          value={{
            mode: 'dev',
            setMode: () => {},
            toggleMode: () => {},
            isLoaded: true,
          }}
        >
          {children}
        </ModeContext.Provider>
      </NextThemesProvider>
    </NextUIProvider>
  );
}
