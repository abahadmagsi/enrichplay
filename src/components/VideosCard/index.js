import {Image, Text, TouchableOpacity, View} from 'react-native';
import {styles} from './styles';
import {Icons, Images} from '../../const/Images';
import {hp} from '../../const/Libraries';

const VideoCard = ({data}) => {
  const {
    videoThumbnail,
    channelProfile,
    channelName,
    videoName,
    views,
    minutes,
    id,
  } = data;
  return (
    <TouchableOpacity style={styles.container}>
      <Image source={videoThumbnail} style={styles.videoThumbnail} />
      <View style={styles.videoFooter}>
        <Image source={channelProfile} style={styles.channelProfile} />
        <View style={styles.videoFooterRightView}>
          <Text style={styles.videoName}>{videoName}</Text>
          <View style={styles.videoInfoView}>
            <Text style={styles.channelName}>{channelName}</Text>
            <Image source={Icons.dot} style={styles.dot} />
            <Text style={styles.channelName}>{views} Views</Text>
            <Image source={Icons.dot} style={styles.dot} />
            <Text style={styles.channelName}>{minutes} ago</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default VideoCard;
