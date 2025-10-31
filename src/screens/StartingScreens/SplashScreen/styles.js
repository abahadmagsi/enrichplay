import {StyleSheet} from 'react-native';
import {themeColor} from '../../../const/Colors';
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColor.blackBackground,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  title: {
    fontFamily: 'ArchivoBlack-Regular',
    color: 'white',
    fontSize: 24,
    textTransform: 'uppercase',
    // lineHeight: 26,
    // backgroundColor: 'red',
  },
  logo: {
    marginRight: 26,
    width: 52,
    height: 52,
    resizeMode: 'contain',
    // backgroundColor: 'red',
  },
});
