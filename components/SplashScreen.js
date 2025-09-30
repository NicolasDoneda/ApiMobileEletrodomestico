import React, { useEffect } from "react";
import { View, ActivityIndicator, Image, StyleSheet } from "react-native";

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Home");
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={StyleSheet.splashContainer}>
      <Image
        source={{
          uri: "https://ingresso-a.akamaihd.net/b2b/production/uploads/article/image/4057/e4165https://www.google.com/url?sa=i&url=https%3A%2F%2Fbr.freepik.com%2Ffotos-vetores-gratis%2Fjesus-png&psig=AOvVaw30q2vm62WF_9ExgXDtiMjc&ust=1759275238125000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCODLou6Q_48DFQAAAAAdAAAAABAL61e5a8bc2f64884cc2402682f50.jpg",
        }}
        style={StyleSheet.splashImage}
      />
      <ActivityIndicator
        size="large"
        color="#0000ff"
        style={StyleSheet.loader}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  splashImage: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  loader: {
    marginTop: 20,
  },
});

export default SplashScreen;