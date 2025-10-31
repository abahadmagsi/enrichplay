import React from 'react';
import {Image, Text, View} from 'react-native';
import styles from './styles';
import {Images} from '../../../const/Images';
import {themeColor} from '../../../const/Colors';
import {useNavigation} from '@react-navigation/native';
import {Screens} from '../../../const/Screens';
import {CustomButton} from '../../../components';
const GetStartedScreen = () => {
  const nav = useNavigation();

  return (
    <View style={styles.main}>
      <Image source={Images.mainLogo} style={styles.mainLogo} />
      <Image source={Images.bitcoin} style={styles.bitcoin} />
      <View style={styles.bottomView}>
        <View style={styles.line} />
        <Text style={styles.startText}>Get Started</Text>
        <CustomButton
          buttonTitle={'Continue with wallet'}
          buttonStyles={styles.walletBtn}
          onPress={() => nav.navigate(Screens.LoginScreen)}
        />
        <CustomButton
          buttonTitle={'Create a new account'}
          buttonStyles={styles.createBtn}
          buttonTextStyles={{color: themeColor.blackBackground}}
          onPress={() => nav.navigate(Screens.RegisterScreen)}
        />
      </View>
    </View>
  );
};

export default GetStartedScreen;
