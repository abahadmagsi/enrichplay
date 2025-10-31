import {View, Text, StyleSheet, ImageBackground, Image} from 'react-native';
import {Images} from '../const/Images';
import {hp, wp} from '../const/Libraries';
import {Fonts} from '../const/Fonts';
import {themeColor} from '../const/Colors';
import {styles} from './styles';

const ForYouSectionCard = ({data}) => {
  const {videoName, channelName, channelImage, videoThumbnail} = data;
  console.log('Data => ', data);

  return (
    <ImageBackground
      style={styles.container}
      imageStyle={styles.backgroundImageStyle}
      source={videoThumbnail}>
      <View style={{padding: 15}}>
        <Text style={styles.title}>{videoName}</Text>
        <View style={styles.channelInfo}>
          <Image source={channelImage} style={styles.channelProfileImage} />
          <Text style={styles.channelName}>{channelName}</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default ForYouSectionCard;
