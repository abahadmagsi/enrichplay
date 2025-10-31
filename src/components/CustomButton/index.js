import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {fontColors, themeColor} from '../const/Colors';
import {Fonts} from '../const/Fonts';
import {hp} from '../const/Libraries';
import {styles} from './styles';

const CustomButton = ({
  buttonStyles,
  buttonTextStyles,
  buttonTitle,
  onPress,
}) => {
  return (
    <TouchableOpacity style={[styles.button, buttonStyles]} onPress={onPress}>
      <Text style={[styles.buttonText, buttonTextStyles]}>{buttonTitle}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;
