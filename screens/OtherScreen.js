import { Text } from "react-native";

export default function OtherScreen({route}) {

  return <Text>{route.params.message}</Text>;
}
