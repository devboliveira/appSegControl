import { StyleSheet, Dimensions } from "react-native"
import { themes } from "../../../global/themes";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center", 
        justifyContent: "center",
        backgroundColor: themes.colors.lightGray,
    },

    bodyView: {
        padding: 15,
        width: '100%',
        height: '100%',
        gap: 15,
        flexDirection: 'row',
        flexWrap: 'wrap'
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        color: themes.colors.primary,
    },

    titleInput: {
        color: "gray",
        marginTop: 20,
    },

    button: {
        minWidth:'40%',
        height: 200,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: themes.colors.primary,
        borderRadius: 40,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.44,
        shadowRadius: 10.32,
        elevation: 16,
    },

    textButton: {
        color: themes.colors.white,
        fontWeight: "bold",
        fontSize: 16,
        textAlign: 'center'
    }
})