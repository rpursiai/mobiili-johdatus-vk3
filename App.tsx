import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './pages/HomeScreen';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import SecondScreen from './pages/SecondScreen';
import { RootStackParamList } from './jotain/navigation';
import { PaperProvider } from 'react-native-paper';
import CustomNavigationBar from './components/CustomBar';
import * as React from 'react';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            header: (props) => <CustomNavigationBar {...props} />,
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="SecondScreen" component={SecondScreen} />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </PaperProvider>
  );
}