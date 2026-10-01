import { useState } from 'react';
import { View, Image, Text, Switch, StyleSheet, } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  const convertToDarkMode = () => setDarkMode(current => !current);

  return (
    <View style={[styles.container, {
      backgroundColor:
        darkMode ? 'black' : 'white'
    },]}>
      <StatusBar style={darkMode ? 'light' : 'dark'} />
      <Image
        source={
          require('./assets/knu-logo.png')
        }
        style={styles.image}
      />
      <Text style={[styles.switchText, {
        color: darkMode ?
          'white' : 'black'
      }]}>
        {darkMode ? '스위치: ON' : '스위치: OFF'}
      </Text>
      <Switch
        value={darkMode}
        onValueChange={convertToDarkMode}
        trackColor={{ false: '#767577', true: '#81b0ff' }}
        thumbColor={darkMode ? '#f5dd4b' : '#f4f3f4'}
      />
      <Text
        style={[styles.infoText, {
          color: darkMode ?
            'white' : 'black',
        },
        ]}
      >
        학과: ICT융합공학부{'\n'}
        학번: 202204064{'\n'}
        이름: 손호석
      </Text>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 300,

  },
  switchText: {
    marginBottom: 20,
    fontSize: 20,
  },
  infoText: {
    marginTop: 50,
    fontSize: 25,
  },
});
