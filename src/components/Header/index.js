import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {Icons} from '../../const/Images';
import {wp} from '../../const/Libraries';
import {themeColor} from '../../const/Colors';
import {Fonts} from '../../const/Fonts';
import {useNavigation} from '@react-navigation/native';

const Header = ({back, title, skip}) => {
  const navigation = useNavigation();
  return (
    <View style={styles.row}>
      <View>
        {back && (
          <Pressable onPress={() => navigation.goBack()}>
            <Image source={Icons.backIcon} style={styles.backIcon} />
          </Pressable>
        )}
      </View>
      <View>{title && <Text style={styles.title}>{title}</Text>}</View>
      <View>{skip && <Text style={styles.skip}>Skip</Text>}</View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  skip: {
    color: themeColor.themeWhite,
    fontSize: wp(4),
  },
  title: {
    color: themeColor.themeWhite,
    fontSize: wp(6.5),
    fontFamily: Fonts.Syne700,
  },
  backIcon: {
    resizeMode: 'contain',
    width: wp(5),
    height: wp(5),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: wp(2),
  },
});
