import {StyleSheet} from 'react-native';
import {fontColors, themeColor} from '../../const/Colors';
import {Fonts} from '../../const/Fonts';
import {hp} from '../../const/Libraries';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColor.blackBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  underDevelopmentText: {
    fontFamily: Fonts.Syne700,
    fontSize: hp(2.5),
    color: fontColors.white,
  },
});
