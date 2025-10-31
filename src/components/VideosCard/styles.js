import {StyleSheet} from 'react-native';
import {hp, wp} from '../../const/Libraries';
import {Fonts} from '../../const/Fonts';
import {fontColors} from '../../const/Colors';

export const styles = StyleSheet.create({
  container: {
    width: wp(90),
    alignSelf: 'center',
    height: hp(30),
    marginBottom: 50,
  },
  videoThumbnail: {
    width: '100%',
    height: '80%',
    resizeMode: 'cover',
  },
  videoFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    top: 10,
  },
  channelProfile: {
    width: wp(6),
    height: wp(6),
    borderRadius: 100,
    resizeMode: 'contain',
  },
  videoFooterRightView: {
    left: wp(2),
  },
  videoName: {
    fontFamily: Fonts.Syne600,
    fontSize: hp(2),
    color: fontColors.white,
    // top: 20,
    // left: 10,
  },
  videoInfoView: {
    flexDirection: 'row',
    alignItems: 'center',
    top: 5,
    gap: wp(1),
  },
  channelName: {
    fontFamily: Fonts.RobotoFlex400,
    fontSize: hp(1.8),
    color: fontColors.placeholderColor,
  },
  dot: {
    width: wp(2),
    height: 5,
    resizeMode: 'contain',
    marginHorizontal: wp(1),
  },
});
