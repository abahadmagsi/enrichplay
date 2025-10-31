import {View, Text, StyleSheet, Image} from 'react-native';
import {styles} from './styles';
import {Icons, Images} from '../../const/Images';

const BestTokensSectionCard = ({data}) => {
  const {tokenName, tokenImage, price} = data;
  return (
    <View style={styles.container}>
      <Image source={tokenImage} style={styles.bestTOkenImage} />
      <Text style={styles.bestTokenName}>{tokenName}</Text>
      <View style={styles.bestTokenPriceView}>
        <Image source={Icons.ethereumIcon} style={styles.etherumIcon} />
        <Text style={styles.bestTokenPrice}>{price} ETH</Text>
      </View>
    </View>
  );
};

export default BestTokensSectionCard;
