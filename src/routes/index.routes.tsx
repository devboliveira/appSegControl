import React from "react";
import { StatusBar } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import { Header, getHeaderTitle } from "@react-navigation/elements";
import Login from "../pages/loginPage";
import { themes } from "../../global/themes";
import Home from "../pages/homePage";
import Ronda from "../pages/rondaPage";

export default function Routes() {
    const Stack = createStackNavigator()
    return (
        <Stack.Navigator
            screenOptions={
                {
                    header: ({ options, route, back }) => (
                        <Header
                            headerTitleStyle={{ color: themes.colors.white, fontWeight: 'bold' }}
                            headerStyle={{
                                backgroundColor: themes.colors.primary,
                            }}
                            {...options}
                            back={back}
                            headerBackButtonDisplayMode="minimal"
                            title={getHeaderTitle(options, route.name)
                            }
                            headerShadowVisible={false}
                            headerTitleAlign='center'
                        />
                    ),
                }
            }
            initialRouteName="Login"
        >

            <Stack.Screen
                name="Login"
                component={Login}
                options={{
                    title: 'OPS-SEGCONTROL',
                }}
            />

            <Stack.Screen
                name="Home"
                component={Home}
                options={{
                    title: 'INICIO',
                }}
            />

            <Stack.Screen
                name="Ronda"
                component={Ronda}
                options={{
                    title: 'RONDA',
                }}
            />

        </Stack.Navigator>
    )
}