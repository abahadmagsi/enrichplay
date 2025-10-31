// import {createDrawerNavigator} from '@react-navigation/drawer';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Fonts} from '../const/Fonts';
import {themeColor} from '../const/Colors';
import {Image, Text, View} from 'react-native';
import {hp} from '../const/Libraries';
import {drawerIcons, tabBarIcons} from '../const/Images';
import AppBottomTabNavigation from './AppBottomTabNavigation';
import {UnderDevelopmentScreen} from '../screens';
import {CustomDrawerContent} from '../components';
const Drawer = createDrawerNavigator();

function AppDrawerNavigation() {
  const drawerItems = [
    {
      name: 'HomeTabs',
      component: AppBottomTabNavigation,
      label: 'Home',
      icon: tabBarIcons.homeInactive,
    },
    {
      name: 'ProfileScreen',
      component: UnderDevelopmentScreen,
      label: 'Profile',
      icon: drawerIcons.profileIcon,
    },
    {
      name: 'createVideo',
      component: UnderDevelopmentScreen,
      label: 'Create Video',
      icon: drawerIcons.createVideoIcon,
    },
    {
      name: 'createChannel',
      component: UnderDevelopmentScreen,
      label: 'Create Channel',
      icon: drawerIcons.createChannelIcon,
    },
    {
      name: 'initialToken',
      component: UnderDevelopmentScreen,
      label: 'Initial Token',
      icon: drawerIcons.initialTokenIcon,
    },
    {
      name: 'likedVideos',
      component: UnderDevelopmentScreen,
      label: 'Liked Videos',
      icon: drawerIcons.likedVideosIcon,
    },
    {
      name: 'saved',
      component: UnderDevelopmentScreen,
      label: 'Saved',
      icon: drawerIcons.savedIcon,
    },
    {
      name: 'logout',
      component: UnderDevelopmentScreen,
      label: 'logout',
      icon: drawerIcons.logoutIcon,
    },
  ];
  return (
    <Drawer.Navigator
      // initialRouteName="ProfileScreen"
      screenOptions={{
        headerShown: false,
        drawerStyle: {borderRadius: 0, padding: 0},
        drawerType: 'slide',
        drawerContentContainerStyle: {padding: 0},
        drawerContentStyle: {padding: 0},
        drawerItemStyle: {padding: 0, margin: 0, borderRadius: 0},
        drawerLabelStyle: {
          fontFamily: Fonts.RobotoFlex400,
          fontSize: 14,
          color: themeColor.themeWhite,
        },
      }}
      drawerContent={props => <CustomDrawerContent {...props} />}
      initialRouteName="HomeTabs">
      {/* <Drawer.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{drawerLabel: 'Home'}}
      />
      <Drawer.Screen
        name="ProfileScreen"
        component={HomeScreen}
        options={{drawerLabel: 'Create Video'}}
      /> */}
      {drawerItems.map((item, index) => (
        <Drawer.Screen
          key={index}
          name={item.name}
          component={item.component}
          options={{
            drawerLabel: ({focused, color}) => (
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image
                  source={item.icon}
                  style={{
                    width: 20,
                    height: 22,
                    tintColor: themeColor.themeWhite,
                    marginRight: 10,
                    resizeMode: 'contain',
                  }}
                />
                <Text
                  style={{
                    fontFamily: Fonts.RobotoFlex400,
                    fontSize: hp(2),
                    color: themeColor.themeWhite,
                  }}>
                  {item.label}
                </Text>
              </View>
            ),
          }}
        />
      ))}
    </Drawer.Navigator>
  );
}

export default AppDrawerNavigation;
