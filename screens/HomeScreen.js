import { StatusBar } from "expo-status-bar";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import PrimaryButton from "../components/PrimaryButton";
import { useState } from "react";
import AddWeatherModal from "../components/AddWeatherModal";
import { WeatherData } from "../data/InitialData";
import WeatherCard from "../components/WeatherCard";
import { LinearGradient } from "expo-linear-gradient";

export default function HomeScreen({ navigation }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleAddWeather() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  function handleSeeForecast() {
    navigation.navigate("WeatherForecast", {
        message: 'Everywhere blur!'
    });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <LinearGradient style={styles.screen} colors={["blue", "skyblue"]}>
        <StatusBar style="auto" />
        <View>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={handleAddWeather}>
              <Ionicons name="add-outline" size={32} />
              <Text style={{ fontSize: 24 }}>Add Weather</Text>
            </PrimaryButton>
          </View>
          <View>
            {isModalOpen && (
              <AddWeatherModal open={isModalOpen} onClose={handleCloseModal} />
            )}
          </View>
          <View>
            <FlatList
              data={WeatherData}
              renderItem={(itemData) => (
                <WeatherCard
                  weather={itemData.item}
                  onPress={handleSeeForecast}
                />
              )}
              keyExtractor={(item) => item.id}
              numColumns={2}
              key={3}
            />
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
