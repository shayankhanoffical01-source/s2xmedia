import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { DEFAULT_CMS_BUNDLE } from '../data/defaultSiteData';
import { auth, googleProvider } from '../lib/firebase';
import { loadPublicCmsBundle } from '../lib/cmsService';
import type { CmsBundle } from '../types/cms';

interface CmsContextValue {
  bundle: CmsBundle;
  loading: boolean;
  syncedFromFirestore: boolean;
  firebaseUser: User | null;
  authReady: boolean;
  isFirebaseAdmin: boolean;
  refreshCms: () => Promise<void>;
  setBundleOptimistic: React.Dispatch<React.SetStateAction<CmsBundle>>;
  connectFirebaseGoogle: () => Promise<void>;
  disconnectFirebaseGoogle: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export const OWNER_ADMIN_EMAIL = 'shayankhanoffical01@gmail.com';

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [bundle, setBundle] = useState<CmsBundle>(DEFAULT_CMS_BUNDLE);
  const [loading, setLoading] = useState(true);
  const [syncedFromFirestore, setSyncedFromFirestore] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const refreshCms = useCallback(async () => {
    try {
      const res = await loadPublicCmsBundle();
      setBundle(res.bundle);
      setSyncedFromFirestore(res.syncedFromFirestore);
    } catch (err) {
      console.error('CMS refresh error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCms();
  }, [refreshCms]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Apply live ThemeConfig to CSS variables & document title
  useEffect(() => {
    const theme = bundle.settings.themeConfig;
    const root = document.documentElement;
    root.style.setProperty('--s2x-primary', theme.primaryColor);
    root.style.setProperty('--s2x-secondary', theme.secondaryColor);
    root.style.setProperty('--s2x-accent', theme.accentColor);
    root.style.setProperty('--s2x-bg', theme.backgroundColor);
    root.style.setProperty('--s2x-surface', theme.surfaceColor);
    root.style.setProperty('--s2x-text', theme.textColor);
    root.style.setProperty('--s2x-heading', theme.headingColor);
    root.style.setProperty('--s2x-btn-bg', theme.buttonColor);
    root.style.setProperty('--s2x-btn-text', theme.buttonTextColor);
    root.style.setProperty('--s2x-hover', theme.hoverColor);
    root.style.setProperty(
      '--s2x-font',
      `"${theme.fontFamily}", "Plus Jakarta Sans", "Manrope", ui-sans-serif, system-ui, sans-serif`,
    );
    root.style.setProperty('--s2x-card-radius', theme.cardRadius);
    root.style.setProperty('--s2x-btn-radius', theme.buttonRadius);

    if (bundle.settings.faviconUrl) {
      let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = bundle.settings.faviconUrl;
    }
  }, [bundle.settings]);

  const connectFirebaseGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const disconnectFirebaseGoogle = useCallback(async () => {
    await signOut(auth);
  }, []);

  const isFirebaseAdmin = Boolean(
    firebaseUser &&
      firebaseUser.emailVerified &&
      firebaseUser.email?.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase(),
  );

  return (
    <CmsContext.Provider
      value={{
        bundle,
        loading,
        syncedFromFirestore,
        firebaseUser,
        authReady,
        isFirebaseAdmin,
        refreshCms,
        setBundleOptimistic: setBundle,
        connectFirebaseGoogle,
        disconnectFirebaseGoogle,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used inside CmsProvider');
  }
  return ctx;
}
