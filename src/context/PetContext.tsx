import React, {createContext, useCallback, useContext, useMemo, useState} from 'react';
import {Alert} from 'react-native';

export type PetType = 'dog' | 'cat';

export interface PetProfile {
  name: string;
  type: PetType;
  birthDate?: string;
  favoriteActivities: string[];
}

export interface ChatMessage {
  id: string;
  from: 'pet' | 'user';
  text: string;
  createdAt: string;
}

export interface MemoryEntry {
  id: string;
  date: string; // ISO
  title: string;
  note: string;
  imageUri?: string;
}

interface PetContextValue {
  petProfile: PetProfile;
  themeColor: string;
  messages: ChatMessage[];
  memories: MemoryEntry[];
  addMessage: (text: string, from?: ChatMessage['from']) => void;
  addMemory: (entry: Omit<MemoryEntry, 'id'>) => void;
  updateProfile: (updates: Partial<PetProfile>) => void;
  setThemeColor: (color: string) => void;
}

const PetContext = createContext<PetContextValue | undefined>(undefined);

const initialMessages: ChatMessage[] = [
  {
    id: '1',
    from: 'pet',
    text: '오늘도 함께 산책하던 길을 기억하고 있어요. 언제든 이야기해 줘요.',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    from: 'user',
    text: '보고 싶어, MUDA. 네가 없는 하루가 너무 낯설어.',
    createdAt: new Date().toISOString(),
  },
];

const initialMemories: MemoryEntry[] = [
  {
    id: 'm1',
    date: new Date().toISOString(),
    title: '첫 산책',
    note: '벚꽃이 날리던 날, 처음으로 손잡고 산책했던 추억.',
  },
];

type PetProviderProps = React.PropsWithChildren;

export const PetProvider: React.FC<PetProviderProps> = ({children}) => {
  const [petProfile, setPetProfile] = useState<PetProfile>({
    name: 'MUDA',
    type: 'dog',
    birthDate: '2018-03-17',
    favoriteActivities: ['산책', '낮잠', '장난감 수집'],
  });
  const [themeColor, setThemeColor] = useState<string>('#6C63FF');
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [memories, setMemories] = useState<MemoryEntry[]>(initialMemories);

  const addMessage = useCallback((text: string, from: ChatMessage['from'] = 'user') => {
    if (!text.trim()) {
      Alert.alert('메시지를 입력해 주세요');
      return;
    }
    setMessages((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        from,
        text: text.trim(),
        createdAt: new Date().toISOString(),
      },
    ]);

    if (from === 'user') {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-reply`,
            from: 'pet',
            text: '너의 마음이 잘 느껴졌어. 나는 항상 너를 지켜보고 있어.',
            createdAt: new Date().toISOString(),
          },
        ]);
      }, 900);
    }
  }, []);

  const addMemory = useCallback((entry: Omit<MemoryEntry, 'id'>) => {
    setMemories((prev) => [
      {
        ...entry,
        id: `${Date.now()}`,
      },
      ...prev,
    ]);
  }, []);

  const updateProfile = useCallback((updates: Partial<PetProfile>) => {
    setPetProfile((prev) => ({...prev, ...updates}));
  }, []);

  const value = useMemo(
    () => ({
      petProfile,
      themeColor,
      messages,
      memories,
      addMessage,
      addMemory,
      updateProfile,
      setThemeColor,
    }),
    [petProfile, themeColor, messages, memories, addMessage, addMemory, updateProfile],
  );

  return <PetContext.Provider value={value}>{children}</PetContext.Provider>;
};

export const usePet = () => {
  const context = useContext(PetContext);
  if (!context) {
    throw new Error('usePet must be used within a PetProvider');
  }
  return context;
};

