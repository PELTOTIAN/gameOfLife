import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";

/*
Jokaisen solun on oltava 3x3 gridin keskipiste.
Jokaisen solun on tiedettävä mitä ympärillään olevissa kahdeksassa
solussa tapahtuu.

Solun on kerrottava muille jos se on kuollut ja muiden solujen paikka määrittää, onko solu kuollut.
*/

type CellProps = {
  _key?: number;
};

const Cell = ({ _key }: CellProps) => {
  const [alive, setAlive] = useState<boolean>(true);

  return (
    <View
      key={_key}
      style={{
        width: 50,
        height: 50,
        borderRadius: 7,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <LinearGradient
        colors={["rgba(64, 190, 190, 1)", "rgba(0,126,126 ,1)"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{
          width: 50,
          height: 50,
          borderRadius: 7,
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 1)",
        }}
      >
        <View></View>
      </LinearGradient>
    </View>
  );
};

export default Cell;
