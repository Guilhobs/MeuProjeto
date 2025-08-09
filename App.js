import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import TelaDesafio from './src/screens/TelaDesafio';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="dark-content" />
      <TelaDesafio />
    </SafeAreaView>
  );
}