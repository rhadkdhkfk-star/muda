import React, {useMemo, useState} from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NavigationProp, ParamListBase} from '@react-navigation/native';

type PetOnboardingScreenProps = {
  navigation: NavigationProp<ParamListBase>;
};

const PetOnboardingScreen: React.FC<PetOnboardingScreenProps> = ({navigation}) => {
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [personality, setPersonality] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [step, setStep] = useState(0);

  const steps = useMemo(
    () => [
      {
        title: '천사가 당신의 아이를 찾고 있습니다.',
        description: '당신의 아이의 이름을 알려주세요.',
        input: (
          <TextInput
            style={styles.input}
            placeholder="예: 하늘이"
            placeholderTextColor="#aaa"
            value={name}
            onChangeText={setName}
            autoFocus
          />
        ),
        canProceed: name.trim().length > 0,
      },
      {
        title: '추억 속 생일을 기억해 볼까요?',
        description: '해마다 축복했던 그 날을 적으면, 우리 앱도 조용히 기억하고 있을게요.',
        input: (
          <TextInput
            style={styles.input}
            placeholder="예: 2018-03-17"
            placeholderTextColor="#aaa"
            value={birthday}
            onChangeText={setBirthday}
          />
        ),
        canProceed: birthday.trim().length > 0,
      },
      {
        title: '친구의 기분을 떠올려요',
        description: '소심하지만 애교가 많았는지, 장난꾸러기였는지. 마음 속 이야기라면 무엇이든 좋아요.',
        input: (
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="성격이나 특이한 버릇을 적어 주세요."
            placeholderTextColor="#aaa"
            value={personality}
            onChangeText={setPersonality}
            multiline
          />
        ),
        canProceed: personality.trim().length > 0,
      },
      {
        title: '사진도 한 장 준비할까요?',
        description: '지금 당장은 사진 링크를 붙여도 괜찮아요. 나중에 앱 안에서도 바꿀 수 있어요.',
        input: (
          <TextInput
            style={styles.input}
            placeholder="사진 URL (선택)"
            placeholderTextColor="#aaa"
            value={photoUrl}
            onChangeText={setPhotoUrl}
          />
        ),
        canProceed: true,
      },
    ],
    [birthday, name, personality, photoUrl],
  );

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep((prev) => prev + 1);
      return;
    }
    Alert.alert('기록 완료', `${name || '우리 친구'}의 이야기를 기억할 준비가 되었어요!`);
    navigation.reset({
      index: 0,
      routes: [{name: 'MainTabs'}],
    });
  };

  const handleSkipPhoto = () => {
    setPhotoUrl('');
    handleNext();
  };

  const progressText = `${step + 1} / ${steps.length}`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.progressRow}>
          <Text style={styles.progressText}>{progressText}</Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {width: `${((step + 1) / steps.length) * 100}%`},
              ]}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.stepTitle}>{steps[step].title}</Text>
          <Text style={styles.stepDescription}>{steps[step].description}</Text>
          <View style={styles.inputWrapper}>{steps[step].input}</View>
          {step === steps.length - 1 && photoUrl ? (
            <Image source={{uri: photoUrl}} style={styles.preview} />
          ) : null}
        </View>

        <View style={styles.actions}>
          {step === steps.length - 1 ? (
            <TouchableOpacity style={styles.secondaryButton} onPress={handleSkipPhoto}>
              <Text style={styles.secondaryText}>사진은 나중에 등록할래요</Text>
            </TouchableOpacity>
          ) : step > 0 ? (
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setStep((prev) => Math.max(prev - 1, 0))}>
              <Text style={styles.secondaryText}>이전으로 돌아가기</Text>
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            style={[
              styles.primaryButton,
              !steps[step].canProceed && styles.primaryButtonDisabled,
            ]}
            disabled={!steps[step].canProceed}
            onPress={handleNext}>
            <Text style={styles.primaryText}>
              {step === steps.length - 1 ? '기록 시작하기' : '다음 질문'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9F5FF',
  },
  container: {
    flex: 1,
    padding: 24,
    gap: 24,
  },
  progressRow: {
    gap: 8,
  },
  progressText: {
    fontSize: 14,
    color: '#8E8BA3',
    fontWeight: '600',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E4E2F3',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#9C6CFF',
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 10},
    elevation: 4,
    gap: 20,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2C2A3D',
  },
  stepDescription: {
    fontSize: 15,
    color: '#7A768F',
    lineHeight: 22,
  },
  inputWrapper: {
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD8F3',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#2C2A3D',
    backgroundColor: '#FBFAFF',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  preview: {
    width: '100%',
    height: 160,
    borderRadius: 18,
    marginTop: 12,
    backgroundColor: '#F2ECFF',
  },
  actions: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#9C6CFF',
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    backgroundColor: '#D1C3FF',
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: 'rgba(156,108,255,0.3)',
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryText: {
    color: '#6B5AA1',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default PetOnboardingScreen;
