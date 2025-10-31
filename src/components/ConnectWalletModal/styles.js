import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  cancelText: {
    color: themeColor.lightBlack,
  },
  CancelBtn: {
    backgroundColor: themeColor.themeWhite,
    marginTop: hp(2),
  },
  ConnectBtn: {
    marginTop: hp(2),
  },
  modalText: {
    color: themeColor.themeWhite,
    fontSize: wp(4),
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000090',
  },
  modalView: {
    margin: 20,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: wp(80),
    height: hp(40),
    overflow: 'hidden',
    justifyContent: 'center',
  },
});
