import {StyleSheet} from 'react-native';
import {fontColors, themeColor} from '../../../const/Colors';
import {hp, wp} from '../../../const/Libraries';
import {Fonts} from '../../../const/Fonts';

const styles = StyleSheet.create({
  text: {
    color: themeColor.gray,
    fontWeight: 'bold',
  },
  line: {
    borderBottomWidth: 1,
    borderColor: themeColor.gray,
    width: wp(35),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: wp(100),
    paddingVertical: wp(5),
  },
  forgotText: {
    color: themeColor.gray,
  },
  forgotView: {
    alignSelf: 'flex-end',
    marginRight: wp(5),
  },
  headText: {
    fontFamily: Fonts.Syne700,
    color: fontColors.white,
    fontSize: hp(3),
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: themeColor.blackBackground,
  },
  shadesStyles: {
    width: '100%',
    height: '70%',
    resizeMode: 'cover',
    // borderWidth: 4,
    // borderColor: 'red',
    position: 'absolute',
    top: -250,
    left: -170,
  },
  bottomShades: {
    width: '90%',
    height: '50%',
    resizeMode: 'cover',
    position: 'absolute',
    // bottom: -150,
    // right: -100,
    alignSelf: 'flex-end',
  },
});

export default styles;
