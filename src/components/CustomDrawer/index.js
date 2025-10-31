import {View, Text, StyleSheet, ImageBackground, Image} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';
import {Images} from '../../const/Images';
import {hp, wp} from '../../const/Libraries';
import {themeColor} from '../../const/Colors';
import {Fonts} from '../../const/Fonts';
import {styles} from './styles';
const CustomDrawerContent = props => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: themeColor.blackBackground,
      }}>
      <ImageBackground
        style={{
          width: '100%',
          height: '25%',
          padding: 0,
          //   left: -12,
          marginTop: -12,
          marginBottom: 130,
        }}
        imageStyle={styles.profileCoverImage}
        source={Images.profileCOver}>
        <View style={styles.upperViewContentContainer}>
          <View style={styles.profileImageView}>
            <Image source={Images.profileImage} style={styles.profileImage} />
          </View>
          <Text style={styles.profileText}>John Smith</Text>
          <Text style={styles.usernameText}>@johnsmith</Text>
        </View>
      </ImageBackground>
      <DrawerContentScrollView {...props} contentContainerStyle={{flex: 1}}>
        <DrawerItemList {...props} />
        {/* <DrawerItem
          label={'Profile'}
          style={styles.drawerItemStyles}
          labelStyle={styles.drawerItemLabelStyles}
        />
        <DrawerItem
          label={'Create Video'}
          style={styles.drawerItemStyles}
          labelStyle={styles.drawerItemLabelStyles}
        />
        <DrawerItem
          label={'Create Channel'}
          style={styles.drawerItemStyles}
          labelStyle={styles.drawerItemLabelStyles}
        />
        <DrawerItem
          label={'Initail Token'}
          style={styles.drawerItemStyles}
          labelStyle={styles.drawerItemLabelStyles}
        />
        <DrawerItem
          label={'Liked Videos'}
          style={styles.drawerItemStyles}
          labelStyle={styles.drawerItemLabelStyles}
        />
        <DrawerItem
          label={'Saved'}
          style={styles.drawerItemStyles}
          labelStyle={styles.drawerItemLabelStyles}
        />
        <DrawerItem
          label={'Logout'}
          style={styles.drawerItemStyles}
          labelStyle={styles.drawerItemLabelStyles}
        /> */}
      </DrawerContentScrollView>
    </View>
  );
};

export default CustomDrawerContent;
