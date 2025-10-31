import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Screens} from '../const/Screens';
import AppDrawerNavigation from './AppDrawerNavigation';
import AppBottomTabNavigation from './AppBottomTabNavigation';
import {AuthScreens, StartingScreens} from '../screens';

const Stack = createNativeStackNavigator();

export default function AppStackNavigation() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={Screens.SplashScreen}>
      <Stack.Screen
        name={Screens.SplashScreen}
        component={StartingScreens.SplashScreen}
      />
      <Stack.Screen
        name={Screens.IntroScreen}
        component={StartingScreens.IntroScreen}
      />
      <Stack.Screen
        name={Screens.GetStartedScreen}
        component={StartingScreens.GetStartedScreen}
      />
      <Stack.Screen
        name={Screens.ConnectWalletScreen}
        component={StartingScreens.ConnectWalletScreen}
      />

      <Stack.Screen
        name={Screens.RegisterScreen}
        component={AuthScreens.RegisterScreen}
      />
      <Stack.Screen
        name={Screens.LoginScreen}
        component={AuthScreens.LoginScreen}
      />
      <Stack.Screen
        name={Screens.DrawerScreens}
        component={AppDrawerNavigation}
      />
      <Stack.Screen
        name={Screens.BottomTabScreens}
        component={AppBottomTabNavigation}
      />
    </Stack.Navigator>
  );
}
