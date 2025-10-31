import {View, Text, StyleSheet, SafeAreaView, StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import AppStackNavigation from './src/navigations/AppStackNavigation';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {themeColor} from './src/const/Colors';
import AppDrawerNavigation from './src/navigations/AppDrawerNavigation';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex: 1}}>
        <StatusBar
          barStyle="light-content"
          backgroundColor={themeColor.blackBackground}
        />
        <NavigationContainer>
          <AppStackNavigation />
          {/* <AppDrawerNavigation /> */}
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
