import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const CustomHeader: React.FC = () => (
  <View style={styles.header}>
    <TouchableOpacity>
      <Ionicons name="menu-outline" size={24} color="#1F1F1F" />
    </TouchableOpacity>

    <Text style={styles.title}>우리 앱</Text>

    <View style={styles.rightIcons}>
      <TouchableOpacity style={styles.iconButton}>
        <Ionicons name="person-circle-outline" size={24} color="#1F1F1F" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.iconButton}>
        <Ionicons name="notifications-outline" size={24} color="#1F1F1F" />
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F1F1F',
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 10,
  },
});

export default CustomHeader;

