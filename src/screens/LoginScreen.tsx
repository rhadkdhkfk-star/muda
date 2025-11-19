import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  Animated,
  Dimensions,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NavigationProp, ParamListBase} from '@react-navigation/native';
import {LinearGradient} from 'expo-linear-gradient';

type LoginScreenProps = {
  navigation: NavigationProp<ParamListBase>;
};

const LoginScreen: React.FC<LoginScreenProps> = ({navigation}) => {
  const handleStart = () => {
    navigation.reset({
      index: 0,
      routes: [{name: 'MainTabs'}],
    });
  };
  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('로그인이 필요해요', '아이디와 비밀번호를 모두 입력해 주세요.');
      return;
    }
    navigation.navigate('PetOnboarding');
  };

  const petImages = [
    require('../../assets/pexels-chevanon-1108099.jpg'),
    require('../../assets/pexels-hnoody93-58997.jpg'),
    require('../../assets/pexels-pixabay-104827.jpg'),
    require('../../assets/pexels-pixabay-416160.jpg'),
    require('../../assets/pexels-pixabay-45201.jpg'),
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const translateAnim = useRef(new Animated.Value(0)).current;
  const screenWidth = Dimensions.get('window').width;
  const cycleTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentIndexRef = useRef(0);
  const extendedSlides = [...petImages, petImages[0]];

  useEffect(() => {
    const startCycle = () => {
      currentIndexRef.current += 1;
      Animated.timing(translateAnim, {
        toValue: -currentIndexRef.current * screenWidth,
        duration: 1000,
        useNativeDriver: true,
      }).start(() => {
        if (currentIndexRef.current === petImages.length) {
          translateAnim.setValue(0);
          currentIndexRef.current = 0;
          setCurrentSlide(0);
        } else {
          setCurrentSlide(currentIndexRef.current);
        }
        cycleTimeout.current = setTimeout(startCycle, 2500);
      });
    };

    cycleTimeout.current = setTimeout(startCycle, 2500);
    return () => {
      if (cycleTimeout.current) {
        clearTimeout(cycleTimeout.current);
      }
    };
  }, [petImages.length, screenWidth, translateAnim]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.backgroundContainer} pointerEvents="none">
        <Animated.View
          style={[
            styles.sliderTrack,
            {
              width: screenWidth * extendedSlides.length,
              transform: [{translateX: translateAnim}],
            },
          ]}>
          {extendedSlides.map((imgSource, index) => (
            <Animated.Image
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              source={imgSource}
              style={[styles.backgroundImage, {width: screenWidth}]}
              resizeMode="cover"
            />
          ))}
        </Animated.View>
      </View>
      <View style={styles.container}>
        <View style={styles.headerBlock}>
          <LinearGradient
            colors={['#FF6B6B', '#FFD166', '#8BE9FD', '#A29BFE']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.logoCircle}>
            <Text style={styles.logoText}>MADA</Text>
          </LinearGradient>
          <Text style={styles.title}>다시 만나는 반려친구</Text>
          <Text style={styles.subtitle}>무지개 다리에 설치된 공중전화로 친구의 연락을 기다리고 있습니다.</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="아이디 또는 이메일"
            placeholderTextColor="rgba(255,255,255,0.7)"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="비밀번호"
            placeholderTextColor="rgba(255,255,255,0.7)"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
            <Text style={styles.primaryButtonText}>로그인</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={handleStart}>
            <Text style={styles.secondaryButtonText}>로그인 없이 둘러보기</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>또는</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialButtons}>
          <TouchableOpacity
            style={[styles.socialButton, styles.googleButton]}
            onPress={() => Alert.alert('Google 연동', 'Google 계정 연동은 준비 중입니다.')}>
            <View style={styles.socialButtonContent}>
              <View style={[styles.socialIcon, styles.googleIcon]}>
                <Text style={[styles.socialIconText, styles.googleIconText]}>G</Text>
              </View>
              <Text style={styles.socialLabel}>Google 계정으로 계속하기</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.socialButton, styles.kakaoButton]}
            onPress={() => Alert.alert('Kakao 연동', '카카오 계정 연동은 준비 중입니다.')}>
            <View style={styles.socialButtonContent}>
              <View style={[styles.socialIcon, styles.kakaoIcon]}>
                <Text style={[styles.socialIconText, styles.kakaoIconText]}>톡</Text>
              </View>
              <Text style={[styles.socialLabel, styles.kakaoLabel]}>카카오 계정으로 계속하기</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1F0F2B',
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  sliderTrack: {
    flexDirection: 'row',
    height: '100%',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    zIndex: 1,
  },
  headerBlock: {
    marginBottom: 40,
    gap: 16,
    alignItems: 'flex-start',
  },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 8},
    elevation: 6,
  },
  logoText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
    lineHeight: 12,
    textAlign: 'center',
    includeFontPadding: false,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 22,
  },
  form: {
    gap: 14,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: '#FFFFFF',
    fontSize: 15,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  primaryButton: {
    backgroundColor: '#6C63FF',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#6C63FF',
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 4,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '500',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  socialButtons: {
    marginTop: 30,
    gap: 14,
  },
  socialButton: {
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'stretch',
    borderWidth: 1.2,
    paddingHorizontal: 16,
  },
  socialButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleButton: {
    borderColor: '#CBD5F5',
    backgroundColor: '#FFFFFF',
  },
  kakaoButton: {
    borderColor: '#FACC15',
    backgroundColor: '#FFE81B',
  },
  googleIcon: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  kakaoIcon: {
    backgroundColor: '#3C1E1E',
  },
  socialLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  socialIconText: {
    fontSize: 18,
    fontWeight: '700',
  },
  googleIconText: {
    color: '#4285F4',
  },
  kakaoLabel: {
    color: '#3C1E1E',
  },
  kakaoIconText: {
    color: '#FFE81B',
    fontWeight: '800',
  },
});

export default LoginScreen;
