import { Dimensions, StyleSheet } from "react-native";
import { fontColors, themeColor } from "../../../const/Colors";
import { Fonts } from "../../../const/Fonts";
import { hp, wp } from "../../../const/Libraries";

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    text2: {
        color: themeColor.gray,
        fontWeight: 'bold',
    },
    text: {
        color: themeColor.themePurple,
        marginTop: hp(0.5),
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingVertical: hp(1),
    },
    headText: {
        fontFamily: Fonts.Syne700,
        color: fontColors.white,
        fontSize: hp(3),
        alignSelf: 'center',
    },
    cont: {
        backgroundColor: themeColor.blackBackground,
        paddingHorizontal: wp(5),
    },
    container: {
        justifyContent: 'center',
    },
});

export default styles;