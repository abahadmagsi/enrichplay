import {
  Image,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Dimensions,
  ImageBackground,
} from 'react-native';
import React from 'react';
import {fontColors, themeColor} from './../../../const/Colors';
import Carousel from 'react-native-reanimated-carousel';

// import mainLogo from './../assets/icons/mainLogo.png';
import mainLogo from './../../../assets/icons/mainLogo.png';
import {hp, wp} from './../../../const/Libraries';
const {width, height} = Dimensions.get('window');

import introScreenCardBackground from './../../../assets/images/introScreenCardBackground.png';

import image_3d_1 from './../../../assets/images/image_3d_1.png';
import image_3d_2 from './../../../assets/images/image_3d_2.png';
import image_3d_3 from './../../../assets/images/image_3d_3.png';
import {Fonts} from '../const/Fonts';
import {useNavigation} from '@react-navigation/native';
import {Screens} from './../../../const/Screens';
import {styles} from './styles';
import {CustomButton} from '../../../components';
const IntroScreen = () => {
  const slides = [
    {
      id: 1,
      title: 'Let The Play',
      subTitle: `Be ROLLIN'`,
      image: image_3d_1,
      description: `Lorem ipsum dolor sit amet,  accumsan tortor eu consectetur adipiscing elit. `,
    },
    {
      id: 2,
      title: 'Get Investments To',
      subTitle: `Create Content`,
      image: image_3d_2,
      description: `Lorem ipsum dolor sit amet,  accumsan tortor eu consectetur adipiscing elit. `,
    },
    {
      id: 3,
      title: 'Invest In Content',
      subTitle: `Creators`,
      image: image_3d_3,
      description: `Lorem ipsum dolor sit amet,  accumsan tortor eu consectetur adipiscing elit. `,
    },
  ];
  return (
    <View style={styles.container}>
      <ImageHeader />
      <Carousel
        loop={false}
        width={wp(100)}
        style={{alignSelf: 'center', top: -30}}
        height={hp(80)}
        // autoPlay={true}
        data={slides}
        // scrollAnimationDuration={1000}
        onSnapToItem={index => console.log('current index:', index)}
        renderItem={({item, index}) => (
          <IntroScreenCard index={index} data={item} />
        )}
        mode="parallax"
      />
    </View>
  );
};

const IntroScreenCard = ({index, data}) => {
  const navigation = useNavigation();
  let highlightedFontColor =
    index == 0
      ? fontColors.blue
      : index == 1
      ? fontColors.pink
      : fontColors?.yellow;
  return (
    <ImageBackground
      style={styles.introScreenCardContainerImage}
      imageStyle={styles.cardBackgroundImageStyles}
      source={introScreenCardBackground}>
      <Image source={data?.image} style={styles.image_3d} />
      <View style={styles.introScreenCardSection}>
        <Text style={styles.introScreenCardTitle}>{data?.title}</Text>
        <Text
          style={[styles.introScreenCardTitle, {color: highlightedFontColor}]}>
          {data?.subTitle}
        </Text>
        <Text style={styles.introScreenCardDescription}>
          {data?.description}
        </Text>
      </View>
      {index == 2 && (
        <CustomButton
          buttonTitle={'Get Started'}
          buttonStyles={{top: 15}}
          onPress={() => navigation.navigate(Screens.GetStartedScreen)}
        />
      )}
      <IntroScreenCardFooter active={index} />
    </ImageBackground>
  );
};

const IntroScreenCardFooter = ({active}) => {
  let selectedDotStyles = {
    width: 30,
    backgroundColor:
      active == 0
        ? fontColors.blue
        : active == 1
        ? fontColors.pink
        : fontColors.yellow,
  };
  return (
    <View style={[styles.footerDotsView, active == 2 && {top: hp(5)}]}>
      <View style={[styles.dot, active == 0 && selectedDotStyles]} />
      <View style={[styles.dot, active == 1 && selectedDotStyles]} />
      <View style={[styles.dot, active == 2 && selectedDotStyles]} />
    </View>
  );
};

const ImageHeader = () => {
  return <Image source={mainLogo} style={styles.mainLogo} />;
};

export default IntroScreen;
