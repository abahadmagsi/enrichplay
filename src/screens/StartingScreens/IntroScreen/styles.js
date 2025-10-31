import {StyleSheet} from 'react-native';
import {fontColors, themeColor} from '../../../const/Colors';
import {Fonts} from '../../../const/Fonts';
import {hp, wp} from '../../../const/Libraries';
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColor.blackBackground,
    paddingTop: hp(10),
  },
  mainLogo: {
    width: wp(70),
    height: hp(6),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  introScreenCardContainerImage: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
  },
  cardBackgroundImageStyles: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  image_3d: {
    height: '60%',
    width: '90%',
    resizeMode: 'contain',
    // top: 30,
    alignSelf: 'center',
  },
  introScreenCardSection: {
    paddingHorizontal: '10%',
    width: '100%',
    // backgroundColor: 'red',
    // flex: 1,
    height: '20%',
  },
  introScreenCardTitle: {
    fontFamily: Fonts.Syne700,
    lineHeight: 35,
    fontSize: hp(3),
    color: themeColor.themeWhite,
  },
  introScreenCardDescription: {
    fontFamily: Fonts.RobotoFlex400,
    fontSize: hp(2),
    color: fontColors.white,
    lineHeight: 18,
    top: hp(3),
  },
  footerDotsView: {
    // backgroundColor: 'red',
    top: hp(10),
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    // position: 'absolute',
  },
  dot: {
    width: 5,
    height: 5,
    backgroundColor: '#FFFFFF',
    margin: 5,
    borderRadius: 100,
    // opacity: '30%',
  },
});
