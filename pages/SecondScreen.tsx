import { useLayoutEffect } from 'react';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackParamList } from '../jotain/navigation'
import { StackScreenProps } from '@react-navigation/stack';


type Props = StackScreenProps<RootStackParamList,'SecondScreen'>;


export default function SecondScreen({ route }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the Second Screen!</Text>
      <Text style={styles.text}>{route.params.message}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});
