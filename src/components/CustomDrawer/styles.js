import {StyleSheet} from 'react-native';
import {themeColor} from '../../const/Colors';
import {Fonts} from '../../const/Fonts';
import {hp} from '../../const/Libraries';

export const styles = StyleSheet.create({
  profileCoverImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  profileImageView: {
    width: '25%',
    height: '47%',
    borderRadius: 100,
    // backgroundColor: 'red',
    alignSelf: 'center',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 100,
  },
  upperViewContentContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    top: 80,
    // marginBottom: 20,
    // paddingBottom: 20,
  },
  profileText: {
    color: themeColor.themeWhite,
    textAlign: 'center',
    fontFamily: Fonts.Syne700,
    fontSize: hp(2),
    marginTop: 10,
  },
  usernameText: {
    color: themeColor.themeWhite,
    textAlign: 'center',
    fontFamily: Fonts.Syne500,
    fontSize: hp(1.8),
  },
});
