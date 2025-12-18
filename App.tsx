import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, Text } from 'react-native';

export default function App() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-slate-900">
      <Text className="text-xl font-semibold text-white">
        EduPal
      </Text>
      <Text className="mt-2 text-slate-200">
        React Native + NativeWind setup complete.
      </Text>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

