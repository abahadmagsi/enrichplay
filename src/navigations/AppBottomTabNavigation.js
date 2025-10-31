import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {borderColors, themeColor} from '../const/Colors';
import {Image, StyleSheet, Text} from 'react-native';
import {tabBarIcons} from '../const/Images';
import {hp, wp} from '../const/Libraries';
import {Fonts} from '../const/Fonts';
import {DrawerScreens, UnderDevelopmentScreen} from '../screens';

const Tab = createBottomTabNavigator();

export default function AppBottomTabNavigation() {
  const tabs = [
    {
      name: 'Home',
      component: DrawerScreens.HomeScreen,
      activeIcon: tabBarIcons.homeActive,
      inactiveIcon: tabBarIcons.homeInactive,
      label: 'Home',
    },
    {
      name: 'TimelineScreen',
      component: UnderDevelopmentScreen,
      activeIcon: tabBarIcons.timelineActive,
      inactiveIcon: tabBarIcons.timelineInactive,
      label: 'Timeline',
    },
    {
      name: 'InboxScreen',
      component: UnderDevelopmentScreen,
      activeIcon: tabBarIcons.inboxActive,
      inactiveIcon: tabBarIcons.inboxInactive,
      label: 'Inbox',
    },
    {
      name: 'SettingsScreen',
      component: UnderDevelopmentScreen,
      activeIcon: tabBarIcons.settingActive,
      inactiveIcon: tabBarIcons.settingInactive,
      label: 'Settings',
    },
  ];
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: themeColor.blackBackground,
          height: hp(8),
          paddingTop: 10,
          borderTopColor: borderColors.tabBarBorderColor,
          borderTopWidth: 0.5,
          borderStyle: 'solid',
        },
      }}>
      {tabs.map((tab, index) => (
        <Tab.Screen
          key={index}
          name={tab.name}
          component={tab.component}
          options={{
            tabBarIcon: ({color, size, focused}) => (
              <Image
                source={focused ? tab.activeIcon : tab.inactiveIcon}
                style={[
                  styles.inactiveIconStyles,
                  focused && styles.activeIconStyles,
                ]}
              />
            ),
            tabBarLabel: ({focused}) =>
              focused && (
                <Text style={[styles.tabBarLabel, {}]}>{tab.label}</Text>
              ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  inactiveIconStyles: {
    height: hp(5),
    width: wp(5),
    resizeMode: 'contain',
  },
  activeIconStyles: {
    top: -5,
  },
  tabBarLabel: {
    color: themeColor.themeWhite,
    fontFamily: Fonts.Syne400,
    fontSize: hp(1.8),
  },
});
