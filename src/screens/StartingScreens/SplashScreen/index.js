import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Image,
  Animated,
  Alert,
} from 'react-native';
import {themeColor} from '../const/Colors';

import logo from './../../../assets/icons/logo.png';
import {useCallback, useEffect, useRef, useState} from 'react';
// import {Screens} from '../const/Screens';
import {styles} from './styles';
import {Screens} from '../../../const/Screens';

const SplashScreen = ({navigation}) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 600,
      delay: 1000,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  const handleTitleShowCompleted = () => {
    // Alert.alert('Animation completed');
    setTimeout(() => {
      navigation.replace(Screens.IntroScreen);
    }, 500);
  };

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} />
      {/* <Text style={styles.title}>EnrichPlay</Text> */}
      <AnimatedText text="ENRICHPLAY" onComplete={handleTitleShowCompleted} />
    </View>
  );
};

const AnimatedText = ({text, onComplete}) => {
  const characters = text.split('');
  const [completedAnimations, setCompletedAnimations] = useState(0);

  const handleAnimationComplete = useCallback(() => {
    setCompletedAnimations(prev => {
      const newCount = prev + 1;
      if (newCount === characters.length && onComplete) {
        onComplete();
      }
      return newCount;
    });
  }, [characters.length, onComplete]);

  return (
    <>
      {characters.map((char, index) => (
        <AnimatedCharacter
          key={index}
          character={char}
          delay={index * 150}
          onAnimationComplete={handleAnimationComplete}
        />
      ))}
    </>
  );
};

const AnimatedCharacter = ({character, delay, onAnimationComplete}) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 300,
      delay: delay,
      useNativeDriver: true,
    }).start(() => {
      if (onAnimationComplete) {
        onAnimationComplete();
      }
    });
  }, [opacity, delay, onAnimationComplete]);

  return (
    <Animated.Text style={[styles.title, {opacity}]}>{character}</Animated.Text>
  );
};

export default SplashScreen;
