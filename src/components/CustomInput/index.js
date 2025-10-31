import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {fontColors} from '../../const/Colors';
import {hp, wp} from '../../const/Libraries';
import {styles} from './styles';

const CustomInput = ({
  title,
  leftIcon,
  value,
  setValue,
  placeholder,
  placeholderTextColor,
  rightIcon,
  secure,
  setSecure,
}) => {
  return (
    <View style={styles.container}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      <View style={styles.inputCont}>
        {leftIcon ? <Image source={leftIcon} style={styles.icon} /> : null}
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor || fontColors.white}
          style={{width: rightIcon ? '85%' : '95%'}}
          secureTextEntry={secure}
        />
        {rightIcon ? (
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            <Image source={rightIcon} style={styles.icon} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default CustomInput;
