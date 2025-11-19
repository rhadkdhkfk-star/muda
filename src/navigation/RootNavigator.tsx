import React from 'react';
import {View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import PetHomeScreen from '../screens/PetHomeScreen';
import LoginScreen from '../screens/LoginScreen';
import PetOnboardingScreen from '../screens/PetOnboardingScreen';
import {usePet} from '../context/PetContext';

export type RootTabParamList = {
  Home: undefined;
  Chat: undefined;
  Memories: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  PetOnboarding: undefined;
  MainTabs: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const MainTabs = () => {
  const {themeColor, petProfile} = usePet();

  const renderIcon = (routeName: keyof RootTabParamList, color: string, size: number) => {
    const iconMap: Record<keyof RootTabParamList, string> = {
      Home: 'home-outline',
      Chat: 'chatbubble-ellipses-outline',
      Memories: 'calendar-outline',
      Settings: 'person-circle-outline',
    };
    return <Ionicons name={iconMap[routeName] as never} color={color} size={size} />;
  };

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: '#FF6B6B',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: '#000000',
          shadowOpacity: 0.08,
          shadowOffset: {width: 0, height: -2},
          shadowRadius: 6,
          paddingBottom: 4,
        },
        tabBarIcon: ({color, size}) => renderIcon(route.name as keyof RootTabParamList, color, size),
      })}>
      <Tab.Screen
        name="Home"
        component={PetHomeScreen}
        options={{
          title: `${petProfile.name} 홈`,
          tabBarLabel: '홈',
        }}
      />
      <Tab.Screen
        name="Chat"
        component={() => <View style={{flex: 1, backgroundColor: '#F8F5EE'}} />}
        options={{tabBarLabel: '대화하기', headerShown: false}}
      />
      <Tab.Screen
        name="Memories"
        component={() => <View style={{flex: 1, backgroundColor: '#F8F5EE'}} />}
        options={{tabBarLabel: '캘린더', headerShown: false}}
      />
      <Tab.Screen
        name="Settings"
        component={() => <View style={{flex: 1, backgroundColor: '#F8F5EE'}} />}
        options={{tabBarLabel: '마이페이지', headerShown: false}}
      />
    </Tab.Navigator>
  );
};

const RootNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="PetOnboarding" component={PetOnboardingScreen} />
    <Stack.Screen name="MainTabs" component={MainTabs} />
  </Stack.Navigator>
);

export default RootNavigator;

