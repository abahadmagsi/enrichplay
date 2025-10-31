import React, {useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import styles from './styles';
import Header from '../../../components/Header';
import {Icons, Images} from '../../../const/Images';
import {ConnectWalletModal} from '../../../components';
const ConnectWalletScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.cont}>
      <Header back={true} title={'Connect Wallet'} skip={true} />
      <Image source={Images.walletImage} style={styles.wallet} />
      <View style={styles.bottomView}>
        <View style={styles.line} />
        <Text style={styles.choose}>Choose Wallet</Text>
        <TouchableOpacity
          style={styles.metaBtn}
          onPress={() => setModalVisible(!modalVisible)}>
          <Image source={Icons.meta} style={styles.meta} />
          <Text style={styles.metaText}>Metamask</Text>
          <Image source={Icons.backIcon} style={styles.back} />
        </TouchableOpacity>
      </View>
      <ConnectWalletModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
    </View>
  );
};

export default ConnectWalletScreen;
