import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import GigsListScreen from "../screens/GigsListScreen";
import GigDetailScreen from "../screens/GigDetailScreen";
import CrearPedidoScreen from "../screens/CrearPedidoScreen";
import PedidosListScreen from "../screens/PedidosListScreen";
import PedidoDetailScreen from "../screens/PedidoDetailScreen";
import CrearGigScreen from "../screens/CrearGigScreen";
import PerfilScreen from "../screens/PerfilScreen";
import EditarGigScreen from "../screens/EditarGigScreen";
import PedidosDelGigScreen from "../screens/PedidosDelGigScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function ExplorarStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Explorar" component={GigsListScreen} />
      <Stack.Screen name="GigDetail" component={GigDetailScreen} options={{ title: "Detalle del Gig" }} />
      <Stack.Screen name="CrearPedido" component={CrearPedidoScreen} options={{ title: "Nuevo pedido" }} />
      <Stack.Screen name="EditarGig" component={EditarGigScreen} options={{ title: "Editar Gig" }} />
      <Stack.Screen name="PedidosDelGig" component={PedidosDelGigScreen} options={{ title: "Pedidos del Gig" }} />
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
        <Tab.Screen
          name="ExplorarTab"
          component={ExplorarStack}
          options={{
            title: "Explorar",
            headerShown: false,
            tabBarIcon: ({ color, size }) => <Ionicons name="search" size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="PedidosTab"
          component={PedidosStack}
          options={{
            title: "Pedidos",
            headerShown: false,
            tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="CrearGig"
          component={CrearGigScreen}
          options={{
            title: "Publicar Gig",
            tabBarIcon: ({ color, size }) => <Ionicons name="add-circle" size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Perfil"
          component={PerfilScreen}
          options={{
            title: "Perfil",
            tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}