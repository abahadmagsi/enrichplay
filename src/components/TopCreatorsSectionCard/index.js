import {View, Text, StyleSheet, Image} from 'react-native';
import {Icons, Images} from './../../const/Images';
import {hp, wp} from '../const/Libraries';
import {themeColor} from '../const/Colors';
import {Fonts} from '../const/Fonts';
import {styles} from './styles';

const TopCreatorsSectionCard = ({data}) => {
  const {channelName, channelImage} = data;
  return (
    <View style={styles.container}>
      <Image source={channelImage} style={styles.topCreatorsImage} />
      <View style={styles.tickIconView}>
        <Image source={Icons.tickIcon} style={styles.tickIcon} />
      </View>
      <Text style={styles.channelName}>{channelName}</Text>
    </View>
  );
};

export default TopCreatorsSectionCard;
