import {Linking, Alert} from 'react-native';

export async function openUrlInBrowser(url: string) {
  const secureUrl = url.replace(/^http:/, 'https:');
  try {
    await Linking.openURL(secureUrl);
  } catch {
    Alert.alert('Ошибка', 'Не удалось открыть браузер');
  }
}
