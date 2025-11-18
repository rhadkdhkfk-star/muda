import React, {useMemo, useState} from 'react';
import {
  SafeAreaView,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {MemoryEntry, usePet} from '../context/PetContext';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const MemoryCalendarScreen = () => {
  const {memories, addMemory, themeColor} = usePet();
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');

  const sections = useMemo(() => {
    const grouped = memories.reduce<Record<string, MemoryEntry[]>>((acc, entry) => {
      const key = new Date(entry.date).toISOString().slice(0, 7);
      acc[key] = acc[key] ? [...acc[key], entry] : [entry];
      return acc;
    }, {});

    return Object.keys(grouped)
      .sort((a, b) => (a > b ? -1 : 1))
      .map((key) => {
        const date = new Date(`${key}-01`);
        const title = date.toLocaleDateString('ko-KR', {year: 'numeric', month: 'long'});
        const data = grouped[key].sort((a, b) => (a.date > b.date ? -1 : 1));
        return {title, data};
      });
  }, [memories]);

  const handleCreateMemory = () => {
    if (!title.trim()) {
      return;
    }
    addMemory({
      date: new Date().toISOString(),
      title: title.trim(),
      note: note.trim(),
    });
    setTitle('');
    setNote('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inputCard}>
        <Text style={styles.cardTitle}>새 추억 기록</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="제목"
          style={styles.textField}
          placeholderTextColor="#94a3b8"
        />
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="메모"
          style={[styles.textField, styles.noteField]}
          placeholderTextColor="#94a3b8"
          multiline
        />
        <TouchableOpacity
          style={[styles.addButton, {backgroundColor: themeColor}]}
          onPress={handleCreateMemory}
          disabled={!title.trim()}>
          <Text style={styles.addButtonText}>기록 추가</Text>
        </TouchableOpacity>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({section}) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        renderItem={({item}) => (
          <View style={styles.memoryRow}>
            <View style={[styles.memoryBullet, {backgroundColor: themeColor}]} />
            <View style={styles.memoryContent}>
              <Text style={styles.memoryDate}>{formatDate(item.date)}</Text>
              <Text style={styles.memoryTitle}>{item.title}</Text>
              {item.note ? <Text style={styles.memoryNote}>{item.note}</Text> : null}
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>아직 기록된 추억이 없어요</Text>
            <Text style={styles.emptySubtitle}>달력을 채울 순간들을 하나씩 적어보세요.</Text>
          </View>
        )}
        stickySectionHeadersEnabled={false}
        style={styles.list}
        contentContainerStyle={sections.length === 0 ? styles.emptyListContent : undefined}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7fc',
    padding: 16,
  },
  inputCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  textField: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0f172a',
  },
  noteField: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  addButton: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  list: {
    flex: 1,
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 8,
  },
  memoryRow: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
  },
  memoryBullet: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 8,
  },
  memoryContent: {
    flex: 1,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e2e8f0',
    paddingBottom: 12,
  },
  memoryDate: {
    fontSize: 12,
    color: '#94a3b8',
  },
  memoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: 2,
  },
  memoryNote: {
    fontSize: 14,
    color: '#475569',
    marginTop: 4,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});

export default MemoryCalendarScreen;

