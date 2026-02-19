import { useCallback, useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreenNative from 'expo-splash-screen';
import { View } from 'react-native';
import SplashScreen from './components/SplashScreen';
import OnboardingScreen from './components/OnboardingScreen';
import HomeScreen from './components/HomeScreen';

SplashScreenNative.preventAutoHideAsync();

type Screen = 'splash' | 'onboarding' | 'home';

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [fontLoadTimedOut, setFontLoadTimedOut] = useState(false);

  const [fontsLoaded, fontError] = useFonts({
    'Satoshi-Black': require('./assets/fonts/Satoshi-Black.ttf'),
    'Oswald-Regular': require('./assets/fonts/Oswald-Regular.ttf'),
    'Oswald-Bold': require('./assets/fonts/Oswald-Bold.ttf'),
  });
  const canRender = fontsLoaded || !!fontError || fontLoadTimedOut;

  useEffect(() => {
    const timeout = setTimeout(() => setFontLoadTimedOut(true), 3000);
    return () => clearTimeout(timeout);
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (canRender) {
      await SplashScreenNative.hideAsync();
    }
  }, [canRender]);

  // Auto-advance from splash to onboarding after 2.5s
  useEffect(() => {
    if (!canRender) return;
    const timer = setTimeout(() => setScreen('onboarding'), 2500);
    return () => clearTimeout(timer);
  }, [canRender]);

  if (!canRender) {
    return null;
  }

  return (
      <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      {screen === 'splash' && <SplashScreen />}
      {screen === 'onboarding' && <OnboardingScreen onAuthComplete={() => setScreen('home')} />}
      {screen === 'home' && <HomeScreen />}
    </View>
  );
}
