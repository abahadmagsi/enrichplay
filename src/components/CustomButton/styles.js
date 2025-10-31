import {StyleSheet} from 'react-native';
import {fontColors, themeColor} from '../../const/Colors';
import {Fonts} from '../../const/Fonts';
import {hp} from '../../const/Libraries';

export const styles = StyleSheet.create({
  button: {
    backgroundColor: themeColor.themePurple,
    width: '60%',
    alignSelf: 'center',
    // height: '6%',
    padding: 11,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },
  buttonText: {
    color: fontColors.white,
    fontFamily: Fonts.Syne700,
    fontSize: hp(1.8),
  },
});
