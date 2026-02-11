import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {Ionicons, FontAwesome} from "@expo/vector-icons";
import PrimaryButton from "./components/PrimaryButton";
import { useState } from "react";
import AddWeatherModal from "./components/AddWeatherModal";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleAddWeather() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <SafeAreaView>
      <StatusBar style="auto"/>
      <View>
        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={handleAddWeather}>
            <Ionicons name="add-outline" size={32}/>
            <Text style={{fontSize: 24}}>Add Weather</Text>
          </PrimaryButton>
        </View>
        <View>
          {isModalOpen && <AddWeatherModal open={isModalOpen} onClose={handleCloseModal} />}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
