import {
  View,
  Text,
  StyleSheet,
  SectionList,
  ScrollView,
  FlatList,
} from 'react-native';
import {themeColor} from '../../../const/Colors';
import {Fonts} from '../../../const/Fonts';
import DrawerScreensHeader from '../../../components/Header/DrawerScreensHeader';
import {styles} from './styles';
import {bestTokens, forYou, topCreators, videoData} from '../../../const/data';
import {
  BestTokensSectionCard,
  VideoCard,
  SectionTitle,
  ForYouSectionCard,
  TopCreatorsSectionCard,
} from '../../../components';

const HomeScreen = ({navigation, route}) => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: themeColor.blackBackground,
        // paddingHorizontal: 16,
      }}>
      <DrawerScreensHeader navigation={navigation} title={'Home'} />
      <ScrollView style={{flex: 1}}>
        <View>
          <SectionTitle title={'Fore You'} buttonText={'More'} />
          <FlatList
            data={forYou}
            keyExtractor={i => i.id}
            renderItem={(item, index) => <ForYouSectionCard data={item.item} />}
            horizontal
          />
        </View>
        <View style={{marginVertical: 10}}>
          <SectionTitle title={'Top Creators'} buttonText={'See all'} />
          <FlatList
            data={topCreators}
            keyExtractor={i => i.id}
            renderItem={(item, index) => (
              <TopCreatorsSectionCard data={item.item} />
            )}
            horizontal
          />
        </View>
        <View style={{marginTop: 10}}>
          <SectionTitle title={'Best Tokens'} buttonText={'See all'} />
          <FlatList
            data={bestTokens}
            keyExtractor={i => i.id}
            renderItem={(item, index) => (
              <BestTokensSectionCard data={item.item} />
            )}
            horizontal
          />
        </View>
        <View style={{marginTop: 10}}>
          <SectionTitle title={'Videos'} buttonText={'See all'} />
          <FlatList
            data={videoData}
            keyExtractor={i => i.id}
            renderItem={(item, index) => <VideoCard data={item.item} />}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export const UnderDevelopmentText = () => {
  return (
    <Text
      style={{
        fontFamily: Fonts.Syne800,
        fontSize: 22,
        color: 'white',
        flex: 1,
        textAlign: 'center',
        textAlignVertical: 'center',
      }}>
      Under Development
    </Text>
  );
};

export default HomeScreen;
