import { createDrawerNavigator } from '@react-navigation/drawer';
import Home from '../pages/homePage';

const Drawer = createDrawerNavigator();

function MyDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Home" component={Home} />
    </Drawer.Navigator>
  );
}