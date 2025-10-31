import React, {useState} from 'react';
import {Text, ScrollView, TouchableOpacity} from 'react-native';
import styles from './styles';
import {hp, wp} from '../../../const/Libraries';
import {Icons} from '../../../const/Images';
import {fontColors, themeColor} from '../../../const/Colors';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import {useNavigation} from '@react-navigation/native';
import {Screens} from '../../../const/Screens';
import {CustomButton, CustomInput} from '../../../components';
const RegisterScreen = () => {
  const nav = useNavigation();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [secure, setSecure] = useState(true);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
      style={styles.cont}>
      <Text style={[styles.headText, {marginTop: hp(5)}]}>SignUp</Text>
      <Text style={[styles.headText, {marginVertical: hp(3)}]}>
        Create a new account
      </Text>
      <CustomInput
        title={'Name'}
        leftIcon={Icons.profileIcon}
        placeholder={'Enter your name'}
        value={email}
        setValue={setEmail}
        placeholderTextColor={fontColors.placeholderColor}
      />
      <CustomInput
        title={'Username'}
        leftIcon={Icons.plusProfileIcon}
        placeholder={'Enter your username'}
        value={email}
        setValue={setEmail}
        placeholderTextColor={fontColors.placeholderColor}
      />
      <CustomInput
        title={'Email Address'}
        leftIcon={Icons.emailIcon}
        placeholder={'Enter your email address'}
        value={email}
        setValue={setEmail}
        placeholderTextColor={fontColors.placeholderColor}
      />
      <CustomInput
        title={'Phone Number'}
        leftIcon={Icons.phoneIcon}
        placeholder={'Enter your phone number'}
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
      <CustomInput
        title={'Confirm Password'}
        leftIcon={Icons.lockIcon}
        placeholder={'Re-enter your password'}
        rightIcon={Icons.eyeIcon}
        value={pass}
        setValue={setPass}
        secure={secure}
        setSecure={setSecure}
        placeholderTextColor={fontColors.placeholderColor}
      />
      <TouchableOpacity style={[styles.row, {alignSelf: 'flex-start'}]}>
        <BouncyCheckbox
          iconStyle={{borderRadius: 5, borderColor: themeColor.themeWhite}}
          innerIconStyle={{
            borderRadius: 5,
            borderColor: themeColor.themeWhite,
            backgroundColor: 'transparent',
          }}
          fillColor="transparent"
          size={20}
        />
        <Text style={styles.text}>Term & condition</Text>
        <Text style={[styles.text, {color: themeColor.themeWhite}]}> and </Text>
        <Text style={styles.text}>privacy policy</Text>
      </TouchableOpacity>
      <CustomButton
        buttonTitle={'Sign up'}
        buttonStyles={{marginVertical: wp(5), width: wp(60)}}
        onPress={() => nav.goBack()}
      />
      <TouchableOpacity
        style={[styles.row, {justifyContent: 'center'}]}
        onPress={() => nav.navigate(Screens.LoginScreen)}>
        <Text style={styles.text2}>Already have an account? </Text>
        <Text style={[styles.text2, {color: themeColor.themePurple}]}>
          Login
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default RegisterScreen;
