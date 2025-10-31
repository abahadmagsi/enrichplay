import React from 'react';
import {ImageBackground, Modal, StyleSheet, Text, View} from 'react-native';
import {Images} from '../../const/Images';
import {hp, wp} from '../../const/Libraries';
import {themeColor} from '../../const/Colors';
import CustomButton from '../CustomButton';
import {styles} from './styles';

const ConnectWalletModal = ({modalVisible, setModalVisible}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(!modalVisible)}>
      <View style={styles.centeredView}>
        <ImageBackground source={Images.modalBg} style={styles.modalView}>
          <Text style={styles.modalText}>Do you want to connect wallet?</Text>
          <CustomButton
            buttonStyles={styles.ConnectBtn}
            buttonTitle={'Connect Wallet'}
            onPress={() => setModalVisible(!modalVisible)}
          />
          <CustomButton
            buttonStyles={styles.CancelBtn}
            buttonTitle={'Cancel'}
            buttonTextStyles={styles.cancelText}
            onPress={() => setModalVisible(!modalVisible)}
          />
        </ImageBackground>
      </View>
    </Modal>
  );
};

export default ConnectWalletModal;
