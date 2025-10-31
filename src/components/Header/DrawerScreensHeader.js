import {View, Text, StyleSheet, Image, Pressable} from 'react-native';
import {hp, wp} from '../../const/Libraries';
import {drawerIcons, Icons} from '../../const/Images';
import {Fonts} from '../../const/Fonts';
import {themeColor} from '../../const/Colors';
import {useNavigation} from '@react-navigation/native';

const DrawerScreensHeader = ({navigation, title}) => {
  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.toggleDrawer()}>
        <Image
          source={drawerIcons.drawerToggleIcon}
          style={styles.drawerToggleIconStyles}
        />
      </Pressable>
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.rightView}>
        <Image style={styles.searchIcon} source={Icons.searchIcon} />
        <Image style={styles.searchIcon} source={Icons.notificationIcon} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: 'white',
    // width: wp(100),
    // height: hp(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  drawerToggleIconStyles: {
    width: wp(6),
    height: hp(6),
    resizeMode: 'contain',
  },
  headerTitle: {
    fontFamily: Fonts.Syne700,
    fontSize: hp(2.6),
    color: themeColor.themeWhite,
  },
  rightView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  searchIcon: {
    width: wp(6),
    height: hp(6),
    resizeMode: 'contain',
  },
});

export default DrawerScreensHeader;
