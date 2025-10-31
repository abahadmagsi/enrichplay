import { StyleSheet } from "react-native";
import { hp, wp } from "../../../const/Libraries";
import { fontColors, themeColor } from "../../../const/Colors";
import { Fonts } from "../../../const/Fonts";

const styles = StyleSheet.create({
    line: {
        backgroundColor: themeColor.lightBlack2,
        height: hp(0.5),
        width: wp(30),
        borderRadius: 10,
        alignSelf: 'center',
        position: 'absolute',
        top: 10,
    },
    walletBtn: {
        width: wp(90),
    },
    createBtn: {
        backgroundColor: fontColors.white,
        marginTop: hp(2),
        width: wp(90),
    },
    startText: {
        alignSelf: 'center',
        fontFamily: Fonts.Syne600,
        fontSize: wp(5),
        color: fontColors.white,
        marginBottom: hp(2),
    },
    bottomView: {
        position: 'absolute',
        bottom: 0,
        width: wp(100),
        backgroundColor: themeColor.lightBlack,
        height: hp(35),
        borderTopLeftRadius: wp(10),
        borderTopRightRadius: wp(10),
        paddingTop: wp(10),
    },
    bitcoin: {
        width: wp(95),
        height: hp(40),
        resizeMode: 'contain',
        alignSelf: 'center',
    },
    mainLogo: {
        width: wp(70),
        height: hp(6),
        resizeMode: 'contain',
        alignSelf: 'center',
        marginVertical: hp(5),
    },
    main: {
        backgroundColor: themeColor.blackBackground,
        width: wp(100),
        height: hp(100),
    },
});

export default styles;