import { Modal, Text } from "react-native";
import PrimaryButton from "./PrimaryButton";
import {Ionicons, FontAwesome} from "@expo/vector-icons";
import { FontSize } from "../utils/fontSize";


export default function AddWeatherModal({open, onClose}) {
    return (
        <Modal visible={open} animationType="slide">
            <PrimaryButton onPress={onClose} >
                <Ionicons name="close-outline" size={FontSize.icon2}/>
                <Text>Close</Text>
            </PrimaryButton>
        </Modal>
    );
}