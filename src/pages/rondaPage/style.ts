import { StyleSheet, Dimensions } from "react-native"
import { themes } from "../../../global/themes";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: themes.colors.background,
        padding: 10
    },
    title: { fontSize: 20, marginBottom: 5, fontWeight: "bold" },

    input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 8,
    marginBottom: 10,
  },

  boxInput: {
        width: "97%",
        height: 40,
        borderWidth: 1,
        borderColor: "gray",
        borderRadius: 10,
        paddingHorizontal:5,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: themes.colors.lightGray,
        shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.2,
      shadowRadius: 1.41,
      elevation: 2,
      marginBottom: 20
    },
})