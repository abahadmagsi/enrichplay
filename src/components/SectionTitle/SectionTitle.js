import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {Fonts} from '../const/Fonts';
import {hp} from '../const/Libraries';
import {themeColor} from '../const/Colors';
import {styles} from './styles';

const SectionTitle = ({title, buttonText}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity style={styles.sectionButton}>
        <Text style={styles.sectionButtonText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SectionTitle;
