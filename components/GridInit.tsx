import { View } from "react-native";
const GridInit = () => {
  for (let i = 0; i < 9; i++) {
    <View
      style={{
        backgroundColor: "rgba(126,0,126, 1)",
        borderWidth: 1,
        borderColor: "rgba(0,126,126,1)",
        width: 100,
        height: 100,
      }}
    ></View>;
  }
};

export default GridInit;
