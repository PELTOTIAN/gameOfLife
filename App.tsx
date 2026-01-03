import { View, Text } from "react-native";
import Cell from "./components/Cell";
export default function App() {
  const rows = [];
  for (let row = 0; row < 3000; row++) {
    const cells = [];
    for (let col = 0; col < 3000; col++) {
      cells.push(
        <View key={`cell-${row} - ${col}`} style={{ margin: 4 }}>
          <Text
            style={{
              fontFamily: "Inter-Bold",
              fontSize: 17,
              color: "black",
            }}
          >
            {col.toString()}
          </Text>
        </View>
      );
    }
    rows.push(
      <View key={`row-${row}`} style={{}}>
        {cells}
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={{}}>{rows}</View>
    </View>
  );
}
