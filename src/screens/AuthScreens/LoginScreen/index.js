import React, {useState} from 'react';
import {Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {fontColors, themeColor} from '../../../const/Colors';
import {hp, wp} from '../../../const/Libraries';
import styles from './styles';
import {Icons} from '../../../const/Images';
import shade_1 from './../../../assets/images/shade_1.png';
import shade_2 from './../../../assets/images/shade_2.png';
import {useNavigation} from '@react-navigation/native';
import {Screens} from '../../../const/Screens';
import {CustomButton, CustomInput} from '../../../components';
const LoginScreen = () => {
  const nav = useNavigation();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [secure, setSecure] = useState(true);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={shade_1} style={styles.shadesStyles} />
      <Text style={styles.headText}>Login</Text>
      <Text style={[styles.headText, {marginVertical: hp(5)}]}>
        Welcome Back!
      </Text>
      <CustomInput
        title={'Email Address'}
        leftIcon={Icons.emailIcon}
        placeholder={'Enter your email address'}
        value={email}
        setValue={setEmail}
        placeholderTextColor={fontColors.placeholderColor}
      />
      <CustomInput
        title={'Password'}
        leftIcon={Icons.lockIcon}
        placeholder={'Enter your password'}
        rightIcon={Icons.eyeIcon}
        value={pass}
        setValue={setPass}
        secure={secure}
        setSecure={setSecure}
        placeholderTextColor={fontColors.placeholderColor}
      />
      <TouchableOpacity style={styles.forgotView}>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>
      <CustomButton
        buttonTitle={'Login'}
        buttonStyles={{marginVertical: wp(5)}}
        onPress={() => nav.navigate(Screens.DrawerScreens)}
      />
      <View style={styles.row}>
        <View style={styles.line} />
        <Text style={styles.forgotText}>OR</Text>
        <View style={styles.line} />
      </View>
      <CustomButton
        buttonTitle={'Connect Wallet'}
        buttonStyles={{
          marginVertical: wp(5),
          backgroundColor: fontColors.white,
        }}
        buttonTextStyles={{color: themeColor.blackBackground}}
        onPress={() => nav.navigate(Screens.ConnectWalletScreen)}
      />
      <TouchableOpacity
        style={[styles.row, {justifyContent: 'center'}]}
        onPress={() => nav.navigate(Screens.RegisterScreen)}>
        <Text style={styles.text}>Don't have an account? </Text>
        <Text style={[styles.text, {color: themeColor.themePurple}]}>
          SignUp
        </Text>
      </TouchableOpacity>
      {/* <Image source={shade_2} style={[styles.bottomShades]} /> */}
    </ScrollView>
  );
};

export default LoginScreen;
