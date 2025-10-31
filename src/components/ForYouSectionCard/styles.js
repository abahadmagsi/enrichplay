import {StyleSheet} from 'react-native';
import {Fonts} from '../../const/Fonts';
import {themeColor} from '../../const/Colors';
import {hp, wp} from '../../const/Libraries';

export const styles = StyleSheet.create({
  container: {
    width: wp(70),
    height: hp(20),
    margin: 10,
    justifyContent: 'flex-end',
  },
  backgroundImageStyle: {
    resizeMode: 'stretch',
    borderRadius: 2,
    height: '100%',
    width: '100%',
  },
  channelInfo: {
    flexDirection: 'row',
    // alignSelf: 'flex-end',
    alignItems: 'center',
  },
  channelProfileImage: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    borderRadius: 100,
    // marginHorizontal: 10,
  },
  title: {
    fontFamily: Fonts.Syne700,
    fontSize: hp(1.5),
    color: themeColor.themeWhite,
    marginVertical: 8,
    marginTop: 5,
  },
  channelName: {
    fontFamily: Fonts.RobotoFlex400,
    fontSize: hp(1),
    color: themeColor.themeWhite,
    marginLeft: 3,
  },
});
