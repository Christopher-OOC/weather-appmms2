import { Button, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";

export default function WeatherCard({ weather, onPress }) {
  return (
    <Pressable style={styles.card}>
      <View>
        <Ionicons name={weather.type} size={64} />
        <View>
          <Text>City: {weather.city}</Text>
          <Text>Temperature: {weather.temperature}</Text>
          <Text>Humidity: {weather.humidity}</Text>
          <Text>Type: {weather.type}</Text>
        </View>
        <View style={styles.buttonContainer}>
          <Button onPress={onPress} style={styles.button} title="See forecast..." />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 250,
    borderRadius: 20,
    backgroundColor: "skyblue",
    margin: 15,
    padding: 15,
    elevation: 4,
  },
  buttonContainer: {
    overflow: "hidden",
    borderRadius: 20,
    marginHorizontal: 5,
    marginVertical: 30,
  },
  button: {},
});
