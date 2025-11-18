import 'react-native-gesture-handler';
import React, {useMemo} from 'react';
import {NavigationContainer, DefaultTheme, Theme} from '@react-navigation/native';
import {StatusBar} from 'expo-status-bar';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import RootNavigator from './src/navigation/RootNavigator';
import {PetProvider, usePet} from './src/context/PetContext';

const NavigationRoot = () => {
  const {themeColor} = usePet();

  const appTheme: Theme = useMemo(
    () => ({
      ...DefaultTheme,
      colors: {
        ...DefaultTheme.colors,
        primary: themeColor,
        background: '#fdfcff',
        card: '#ffffff',
        border: '#e5e7eb',
        text: '#0f172a',
      },
    }),
    [themeColor],
  );

  return (
    <NavigationContainer theme={appTheme}>
      <StatusBar style="light" />
      <RootNavigator />
    </NavigationContainer>
  );
};

const App = () => (
  <GestureHandlerRootView style={{flex: 1}}>
    <PetProvider>
      <NavigationRoot />
    </PetProvider>
  </GestureHandlerRootView>
);

export default App;

