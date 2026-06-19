import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import GigsListScreen from "../screens/GigsListScreen";
import GigDetailScreen from "../screens/GigDetailScreen";
import CrearPedidoScreen from "../screens/CrearPedidoScreen";
import PedidosListScreen from "../screens/PedidosListScreen";
import PedidoDetailScreen from "../screens/PedidoDetailScreen";
import CrearGigScreen from "../screens/CrearGigScreen";
import PerfilScreen from "../screens/PerfilScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function ExplorarStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Explorar" component={GigsListScreen} />
      <Stack.Screen name="GigDetail" component={GigDetailScreen} options={{ title: "Detalle del Gig" }} />
      <Stack.Screen name="CrearPedido" component={CrearPedidoScreen} options={{ title: "Nuevo pedido" }} />
    </Stack.Navigator>
  );
}

function PedidosStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Pedidos" component={PedidosListScreen} options={{ title: "Mis pedidos" }} />
      <Stack.Screen name="PedidoDetail" component={PedidoDetailScreen} options={{ title: "Detalle del pedido" }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="ExplorarTab" component={ExplorarStack} options={{ title: "Explorar", headerShown: false }} />
        <Tab.Screen name="PedidosTab" component={PedidosStack} options={{ title: "Pedidos", headerShown: false }} />
        <Tab.Screen name="CrearGig" component={CrearGigScreen} options={{ title: "Publicar Gig" }} />
        <Tab.Screen name="Perfil" component={PerfilScreen} options={{ title: "Perfil" }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}