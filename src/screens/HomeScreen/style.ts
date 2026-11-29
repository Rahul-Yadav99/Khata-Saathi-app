import { colors, spacing } from "@/theme/designSystem";
import { typography } from "@/theme/typography";
import { StyleSheet } from "react-native";
import { moderateScale } from "react-native-size-matters";

export const styles = StyleSheet.create({
    personalText: {
        ...typography.body,
        fontWeight: '500',
        color: colors.disabledColor,
    },
    priceText: {
        fontSize: moderateScale(45),
        fontWeight: "700",
        color: colors.white,
    },
    hiddenText: {
        fontSize: moderateScale(45),
        fontWeight: "700",
        color: colors.white,
    },
    priceContainer: {
        marginVertical: spacing.md
    },
    cardContainer: {
        backgroundColor: colors.primaryColor,
        height: moderateScale(200),
        borderRadius: moderateScale(16),
        marginBottom: spacing.md,
        padding: spacing.md,
    },
    cardName: {
        ...typography.h2,
        color: colors.white,
        fontWeight: '900',
        textAlign: 'right',
    },
    cardTittle: {
        ...typography.h5,
        textTransform: 'uppercase',
        color: colors.disabledColor,
        fontWeight: '400',
        letterSpacing: moderateScale(1.5),
    },
    subCardContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    hideButton: {
        height: moderateScale(30),
        width: moderateScale(30),
        borderRadius: moderateScale(10),
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        right: spacing.md,
        bottom: spacing.md,
        overflow: 'hidden',
    },

    buttonBlur: {
        height: '100%',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
});