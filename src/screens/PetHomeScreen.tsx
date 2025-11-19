import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {NavigationProp, ParamListBase} from '@react-navigation/native';
import CustomHeader from '../components/CustomHeader';

type PetHomeScreenProps = {
  navigation: NavigationProp<ParamListBase>;
};

const PetHomeScreen: React.FC<PetHomeScreenProps> = ({navigation}) => {
  const categories = [
    {icon: 'chatbubble-ellipses-outline', label: '대화하기'},
    {icon: 'calendar-outline', label: '캘린더'},
    {icon: 'time-outline', label: '추억공간'},
    {icon: 'gift-outline', label: '마법가루'},
    {icon: 'musical-notes-outline', label: '추억음악'},
    {icon: 'camera-outline', label: '사진'},
    {icon: 'sparkles-outline', label: '준비중'},
    {icon: 'star-outline', label: '준비중'},
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <CustomHeader />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.bannerCard}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=60',
            }}
            style={styles.bannerImage}
          />
          <View style={styles.bannerOverlay} />
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>오늘의 추천 상품</Text>
            <TouchableOpacity style={styles.bannerButton}>
              <Text style={styles.bannerButtonText}>자세히 보기</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.categoryGrid}>
          {categories.map((item) => (
            <TouchableOpacity key={item.label} style={styles.categoryButton}>
              <Ionicons name={item.icon as never} size={24} color="#4A4A4A" />
              <Text style={styles.categoryLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.memoriesHeader}>
          <Text style={styles.memoriesTitle}>아름다운 기억!</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>전체 보기</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.memoriesList}>
          {[
            {title: '봄날의 산책', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=60'},
            {title: '가을 피크닉', image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=300&q=60'},
            {title: '함께한 여행', image: 'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=300&q=60'},
            {title: '겨울 따뜻함', image: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=300&q=60'},
          ].map((memory) => (
            <View key={memory.title} style={styles.memoryCard}>
              <Image source={{uri: memory.image}} style={styles.memoryImage} />
              <View style={styles.memoryTextBlock}>
                <Text style={styles.memoryCardText}>{memory.title}</Text>
                <Text style={styles.memoryCardSubText}>기록을 이어 보세요</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>추억 상자</Text>
          <View style={styles.memoryBanner}>
            <View style={{flex: 1}}>
              <Text style={styles.memoryTitle}>새로운 추억을 남겨볼까요?</Text>
              <Text style={styles.memorySubtitle}>사진, 편지, 음성 모두 환영해요.</Text>
            </View>
            <TouchableOpacity
              style={styles.memoryButton}
              onPress={() => navigation.navigate('MemoryCalendar')}>
              <Text style={styles.memoryButtonText}>기록하기</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F5EE',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 32,
    gap: 24,
  },
  bannerCard: {
    height: 180,
    borderRadius: 15,
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  bannerContent: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
    justifyContent: 'space-between',
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  bannerButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  bannerButtonText: {
    color: '#000000',
    fontWeight: '600',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#E0F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    flexBasis: '22%',
  },
  categoryLabel: {
    marginTop: 6,
    fontSize: 12,
    color: '#4A4A4A',
    fontWeight: '600',
  },
  memoriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  memoriesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2F2B3A',
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B5AA1',
  },
  memoriesList: {
    paddingTop: 4,
    paddingBottom: 20,
  },
  memoryCard: {
    width: 260,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginRight: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 4},
    elevation: 3,
  },
  memoryImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginRight: 14,
  },
  memoryCardText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2F2B3A',
  },
  memoryTextBlock: {
    flex: 1,
    gap: 4,
  },
  memoryCardSubText: {
    fontSize: 12,
    color: '#8B86A4',
  },
  memoryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    gap: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 6},
    elevation: 2,
  },
  memoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2F2B3A',
  },
  memorySubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#7A768F',
  },
  memoryButton: {
    backgroundColor: '#2F2B3A',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  memoryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  section: {
    gap: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2F2B3A',
  },
});

export default PetHomeScreen;
