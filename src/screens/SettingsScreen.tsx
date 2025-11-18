import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {PetType, usePet} from '../context/PetContext';

const colorPresets = ['#6C63FF', '#FF6BAA', '#F97316', '#10B981', '#0EA5E9'];

const SettingsScreen = () => {
  const {petProfile, updateProfile, setThemeColor, themeColor} = usePet();
  const [name, setName] = useState(petProfile.name);
  const [birthDate, setBirthDate] = useState(petProfile.birthDate ?? '');

  useEffect(() => {
    setName(petProfile.name);
    setBirthDate(petProfile.birthDate ?? '');
  }, [petProfile]);

  const handleSave = () => {
    updateProfile({name: name.trim() || petProfile.name, birthDate: birthDate || undefined});
  };

  const iconName: Record<PetType, string> = {
    dog: 'paw',
    cat: 'moon',
  };

  const renderPetTypeButton = (type: PetType, label: string) => {
    const selected = petProfile.type === type;
    return (
      <TouchableOpacity
        key={type}
        style={[
          styles.typePill,
          selected && {backgroundColor: themeColor},
        ]}
        onPress={() => updateProfile({type})}>
        <Ionicons
          name={iconName[type] as never}
          size={16}
          color={selected ? '#fff' : '#475569'}
        />
        <Text style={[styles.typePillText, selected && styles.typePillTextSelected]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>펫 프로필</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="이름"
          placeholderTextColor="#94a3b8"
          style={styles.input}
        />
        <TextInput
          value={birthDate}
          onChangeText={setBirthDate}
          placeholder="생일 (예: 2018-03-17)"
          placeholderTextColor="#94a3b8"
          style={styles.input}
        />
        <Text style={styles.label}>반려동물 유형</Text>
        <View style={styles.typeRow}>
          {renderPetTypeButton('dog', '강아지')}
          {renderPetTypeButton('cat', '고양이')}
        </View>
        <TouchableOpacity style={[styles.saveButton, {backgroundColor: themeColor}]} onPress={handleSave}>
          <Text style={styles.saveButtonText}>변경 사항 저장</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>테마 색상</Text>
        <View style={styles.colorRow}>
          {colorPresets.map((color) => {
            const isActive = color === themeColor;
            return (
              <TouchableOpacity
                key={color}
                style={[styles.colorSwatch, {backgroundColor: color}]}
                onPress={() => setThemeColor(color)}>
                {isActive ? <Ionicons name="checkmark" color="#fff" size={18} /> : null}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>좋아하는 활동</Text>
        <View style={styles.tagsRow}>
          {petProfile.favoriteActivities.map((activity) => (
            <View key={activity} style={styles.tag}>
              <Text style={styles.tagText}>{activity}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.helperText}>추후 Settings에서 활동을 추가/삭제할 수 있도록 확장해보세요.</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5fb',
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0f172a',
  },
  label: {
    fontSize: 14,
    color: '#475569',
    marginTop: 6,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  typePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#f1f5f9',
  },
  typePillText: {
    fontSize: 14,
    color: '#475569',
  },
  typePillTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  saveButton: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  colorRow: {
    flexDirection: 'row',
    gap: 12,
  },
  colorSwatch: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  tagText: {
    fontSize: 13,
    color: '#3730a3',
  },
  helperText: {
    fontSize: 12,
    color: '#94a3b8',
  },
});

export default SettingsScreen;

