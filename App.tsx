import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
// Import the correct Safe Area components
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const baseUrl = process.env.FE_URL;
  const targetUrl = `${baseUrl}?device_type=mobile`;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <WebView 
          source={{ uri: targetUrl }} 
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Ensures the web view fills the screen safely below the notch
    backgroundColor: '#fff', 
  },
});
