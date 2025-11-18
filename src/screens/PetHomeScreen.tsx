import React from 'react';
import {
  Image,
  ImageSourcePropType,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {LinearGradient} from 'expo-linear-gradient';
import {NavigationProp, ParamListBase} from '@react-navigation/native';

type PetHomeScreenProps = {
  navigation: NavigationProp<ParamListBase>;
};

const petAvatar: ImageSourcePropType = require('../../assets/pexels-chevanon-1108099.jpg');

const PetHomeScreen: React.FC<PetHomeScreenProps> = ({navigation}) => {
  const petName = '하늘이';
  const petDescription = '늘 내 마음에 살아있는 따스한 친구, 매일 보고 싶어.';

  const menuCards = [
    {
      label: `${petName}와 대화하기`,
      icon: 'chatbubbles-outline',
      colors: ['#9EC5FE', '#7BB0F3'],
      onPress: () => navigation.navigate('Chat'),
    },
    {
      label: '추억 달력',
      icon: 'calendar-outline',
      colors: ['#C5BEF4', '#A9A0E5'],
      onPress: () => navigation.navigate('Memories'),
    },
    {
      label: '별빛 성소',
      icon: 'sparkles-outline',
      colors: ['#E7C58F', '#C49C57'],
      onPress: () => navigation.navigate('MemoryCalendar'),
    },
    {
      label: '함께 나누기',
      icon: 'people-outline',
      colors: ['#BFE6DB', '#8DD8C1'],
      onPress: () => navigation.navigate('ShareMemories'),
    },
    {
      label: '프로필 수정',
      icon: 'create-outline',
      colors: ['#F5EBD9', '#E9D4B8'],
      onPress: () => navigation.navigate('EditPetProfile'),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <LinearGradient colors={['#FDFEFE', '#F6F3FF'] as const} style={styles.profileCard}>
          <Image source={petAvatar} style={styles.petImage} />
          <View style={styles.profileTextBlock}>
            <Text style={styles.petName}>{petName}</Text>
            <Text style={styles.petDescription}>{petDescription}</Text>
          </View>
        </LinearGradient>

        <View style={styles.cardStack}>
      {menuCards.map((card) => (
        <TouchableOpacity key={card.label} style={styles.menuButton} onPress={card.onPress}>
          <LinearGradient colors={card.colors as [string, string]} style={styles.menuGradient}>
                <View style={styles.menuContent}>
                  <View style={styles.menuIconWrapper}>
                    <Ionicons name={card.icon as never} size={24} color="#fff" />
                  </View>
                  <Text style={styles.menuLabel}>{card.label}</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
    gap: 24,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 28,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 10},
    elevation: 4,
  },
  petImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginRight: 16,
  },
  profileTextBlock: {
    flex: 1,
    gap: 6,
  },
  petName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1C1C2E',
  },
  petDescription: {
    fontSize: 14,
    color: '#5E6073',
    lineHeight: 20,
  },
  cardStack: {
    gap: 16,
  },
  menuButton: {
    borderRadius: 22,
    overflow: 'hidden',
  },
  menuGradient: {
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  menuContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  menuIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: 0.2,
  },
});

export default PetHomeScreen;
