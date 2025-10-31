import {StyleSheet} from 'react-native';
import {fontColors} from '../../const/Colors';
import {hp, wp} from '../../const/Libraries';

export const styles = StyleSheet.create({
  icon: {
    width: wp(5),
    height: hp(5),
    resizeMode: 'contain',
    marginRight: 5,
  },
  inputCont: {
    borderWidth: 1,
    borderColor: fontColors.white,
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    overflow: 'hidden',
  },
  title: {
    color: fontColors.white,
    fontSize: wp(4.5),
    marginBottom: hp(1),
  },
  container: {
    width: wp(90),
    marginVertical: hp(1),
  },
});
