import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import ChatScreen from '../screens/ChatScreen';
import MemoryCalendarScreen from '../screens/MemoryCalendarScreen';
import SettingsScreen from '../screens/SettingsScreen';
import PetHomeScreen from '../screens/PetHomeScreen';
import LoginScreen from '../screens/LoginScreen';
import {usePet} from '../context/PetContext';

export type RootTabParamList = {
  Home: undefined;
  Chat: undefined;
  Memories: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const MainTabs = () => {
  const {themeColor, petProfile} = usePet();

  const renderIcon = (routeName: keyof RootTabParamList, color: string, size: number) => {
    const iconMap: Record<keyof RootTabParamList, string> = {
      Home: 'home-outline',
      Chat: 'chatbubbles-outline',
      Memories: 'calendar-outline',
      Settings: 'settings-outline',
    };
    return <Ionicons name={iconMap[routeName] as never} color={color} size={size} />;
  };

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerStyle: {backgroundColor: themeColor},
        headerTintColor: '#fff',
        tabBarActiveTintColor: themeColor,
        tabBarInactiveTintColor: '#94a3b8',
        tabBarStyle: {borderTopWidth: 0.5},
        tabBarIcon: ({color, size}) => renderIcon(route.name as keyof RootTabParamList, color, size),
      })}>
      <Tab.Screen
        name="Home"
        component={PetHomeScreen}
        options={{title: `${petProfile.name} 홈`}}
      />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{title: `${petProfile.name}와의 대화`}}
      />
      <Tab.Screen
        name="Memories"
        component={MemoryCalendarScreen}
        options={{title: 'Memory Calendar'}}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{title: 'Settings'}}
      />
    </Tab.Navigator>
  );
};

const RootNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="MainTabs" component={MainTabs} />
  </Stack.Navigator>
);

export default RootNavigator;

