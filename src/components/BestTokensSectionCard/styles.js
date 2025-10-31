import {StyleSheet} from 'react-native';
import {Fonts} from '../../const/Fonts';
import {themeColor} from '../../const/Colors';
import {hp, wp} from '../../const/Libraries';

export const styles = StyleSheet.create({
  container: {
    width: wp(45),
    height: hp(30),
    flex: 1,
    marginHorizontal: wp(2),
    justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: themeColor.lightBlack,
    padding: wp(3),
    borderRadius: 2,
  },
  bestTOkenImage: {
    width: '100%',
    height: '70%',
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  bestTokenName: {
    fontFamily: Fonts.RobotoFlex400,
    fontSize: hp(2),
    color: themeColor.themeWhite,
    textAlign: 'left',
    marginVertical: 10,
  },
  bestTokenPriceView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  etherumIcon: {
    width: wp(5),
    height: wp(5),
    resizeMode: 'contain',
    backgroundColor: themeColor.themeWhite,
    borderRadius: 100,
  },
  bestTokenPrice: {
    fontFamily: Fonts.RobotoFlex400,
    fontSize: hp(2),
    color: themeColor.gray,
    left: wp(2),
  },
});
