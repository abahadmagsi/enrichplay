import {StyleSheet} from 'react-native';
import {themeColor} from '../../const/Colors';
import {Fonts} from '../../const/Fonts';
import {hp, wp} from '../../const/Libraries';

export const styles = StyleSheet.create({
  container: {
    width: wp(20),
    height: hp(10),
    // flex: 1,
    // marginHorizontal: wp(0.1),
    // marginHorizontal: 16,
    // backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topCreatorsImage: {
    width: '70%',
    height: '70%',
    resizeMode: 'center',
    borderRadius: 100,
  },
  tickIconView: {
    backgroundColor: themeColor.themePurple,
    width: '25%',
    height: '25%',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: themeColor.themeWhite,
    alignSelf: 'flex-end',
    marginTop: -20,
    // right: -5,
    left: -10,
  },
  tickIcon: {
    width: '50%',
    height: '50%',
    resizeMode: 'contain',
  },
  channelName: {
    fontFamily: Fonts.RobotoFlex400,
    fontSize: hp(1.5),
    color: themeColor.themeWhite,
    top: 5,
    textAlign: 'center',
  },
});
