import React from 'react';
import { Text } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

function details() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        {/* == Movie Object Data == */}
        <Text> Movie Data</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default details;
