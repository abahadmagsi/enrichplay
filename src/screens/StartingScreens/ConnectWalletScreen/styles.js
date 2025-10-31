import { Dimensions, StyleSheet } from "react-native";
import { themeColor } from "../../../const/Colors";
import { hp, wp } from "../../../const/Libraries";

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    back: {
        resizeMode: 'contain',
        width: wp(6),
        height: wp(6),
        transform: [{ rotateY: '180deg' }],
        position: 'absolute',
        right: 10,
    },
    metaText: {
        color: themeColor.themeWhite,
        fontSize: wp(4),
    },
    meta: {
        resizeMode: 'contain',
        width: wp(15),
        height: wp(15),
    },
    metaBtn: {
        padding: 5,
        borderRadius: 15,
        backgroundColor: themeColor.lightBlack3,
        marginTop: hp(1),
        flexDirection: 'row',
        alignItems: 'center',
    },
    choose: {
        color: themeColor.themeWhite,
        fontSize: wp(6),
        marginTop: hp(1),
    },
    line: {
        width: wp(15),
        height: hp(0.5),
        backgroundColor: themeColor.gray + 50,
        borderRadius: 10,
        alignSelf: 'center',
    },
    bottomView: {
        width: width,
        height: height / 2,
        backgroundColor: themeColor.lightBlack,
        alignSelf: 'center',
        borderTopRightRadius: 40,
        borderTopLeftRadius: 40,
        padding: wp(5),
    },
    wallet: {
        resizeMode: 'contain',
        width: wp(90),
        height: hp(60),
    },
    cont: {
        backgroundColor: themeColor.blackBackground,
        paddingHorizontal: wp(5),
        paddingTop: wp(3),
        width: width,
        height: height,
    },
});

export default styles;