import {StyleSheet} from 'react-native';
import {Fonts} from '../../const/Fonts';
import {hp} from '../../const/Libraries';
import {themeColor} from '../../const/Colors';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontFamily: Fonts.Syne700,
    fontSize: hp(2),
    color: themeColor.themeWhite,
  },
  sectionButtonText: {
    fontFamily: Fonts.RobotoFlex400,
    fontSize: hp(1.5),
    color: themeColor.gray,
  },
});
