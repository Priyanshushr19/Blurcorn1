import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const EnquiryModalContext = createContext({
  bestPriceState: { open: false, product: null },
  callbackState: { open: false, product: null },
  searchOpen: false,
  openBestPrice: () => {},
  closeBestPrice: () => {},
  openCallback: () => {},
  closeCallback: () => {},
  openSearch: () => {},
  closeSearch: () => {},
});

export function EnquiryModalProvider({ children }) {
  const [bestPriceState, setBestPriceState] = useState({ open: false, product: null });
  const [callbackState, setCallbackState] = useState({ open: false, product: null });
  const [searchOpen, setSearchOpen] = useState(false);

  const openBestPrice = useCallback((product = null) => {
    setBestPriceState({ open: true, product });
  }, []);

  const closeBestPrice = useCallback(() => {
    setBestPriceState({ open: false, product: null });
  }, []);

  const openCallback = useCallback((product = null) => {
    setCallbackState({ open: true, product });
  }, []);

  const closeCallback = useCallback(() => {
    setCallbackState({ open: false, product: null });
  }, []);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const value = useMemo(
    () => ({
      bestPriceState,
      callbackState,
      searchOpen,
      openBestPrice,
      closeBestPrice,
      openCallback,
      closeCallback,
      openSearch,
      closeSearch,
    }),
    [
      bestPriceState,
      callbackState,
      searchOpen,
      openBestPrice,
      closeBestPrice,
      openCallback,
      closeCallback,
      openSearch,
      closeSearch,
    ]
  );

  return <EnquiryModalContext.Provider value={value}>{children}</EnquiryModalContext.Provider>;
}

export function useEnquiryModal() {
  return useContext(EnquiryModalContext);
}
