import { Link } from "expo-router"
import { FlatList, Dimensions, Image, Text, View, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { red } from "react-native-reanimated/lib/typescript/Colors";

import { SafeAreaView } from "react-native-safe-area-context";

const itensPerdidos = [
  {
    id: 1,
    title: "Óculos Escuros",
    image: "🕶️",
  },
    {
    id: 2,
    title: "Boné Azul",
    image: "🧢",
  },
    {
    id: 3,
    title: "Fone Headset Bluetooth",
    image: "🎧",
  }
]

const {width} = Dimensions.get("window")

export default function Index() {
  return (

    <SafeAreaView style={style.container }>
      <ScrollView>
      <View>
        <Text style={style.mainTitle}>Achados &</Text>
        <Text style={style.movieTitle }>Perdidos</Text> 
        <Text style={style.welcomeText}>SENAI - Ricardo Lerner · 3 itens ativos</Text>
      </View>
    
    
    
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
        {/* <Image
          source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2mFd3nRxThIB_3fBBtKPMSr7Vsit838zqKg&s" }}
          style={{ width: 200, height: 300 }}
        >
        </Image>
        <Text style={{ fontStyle: "italic" }}>Edit app/index.tsx to edit this screen.</Text> */}

        <Link href={"/../ItemPage/itemPage"} style={{marginTop: 10}}>
          <Text>Ir para página do item</Text>
        </Link>
      </View>

      <View style={style.section}>
        <Text style={style.sectionTitle}>Esta Semana</Text>


    <FlatList
      data={itensPerdidos}
      contentContainerStyle={style.movieList}
      scrollEnabled={false} // Importante: desativa scroll interno para não conflitar com o ScrollView
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
    <TouchableOpacity style={style.card}>
      <View style={style.cardIconContainer}>
        <Text style={style.cardIcon}>{item.image}</Text>
      </View>
      <View style={style.cardContent}>
        <Text style={style.cardTitle}>{item.title}</Text>
        <Text style={style.cardSubtitle}>Clique para ver detalhes</Text>
      </View>
    </TouchableOpacity>
  )}
/>
      </View>

        </ScrollView>
      </SafeAreaView>
);
}

const style = StyleSheet.create({
  container: {
      paddingTop: 10,
      paddingHorizontal: 15,
      backgroundColor: "#fff",
      flex: 1
    },
    mainTitle: {
      color: "#000",
      fontSize: 30,
      fontWeight: "semibold",
      marginBottom: 5
    },
    movieTitle: {
      color: "red",
      fontSize: 30,
    fontStyle: "italic",
      },
      welcomeText: {
      color: "grey"
    },
  
  sectionTitle: {
    color: "#000", 
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 15
  },
  movieList: {
    gap: 15,
    paddingBottom: 20
  },
  card: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 15,
  
  },
  cardIconContainer: {
    backgroundColor: "#f5f5f5",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15
  },
  cardIcon: {
    fontSize: 30
  },
  cardContent: {
    flex: 1
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333"
  },
  cardSubtitle: {
    fontSize: 14,
    color: "grey",
    marginTop: 2
  }
});

// const style = StyleSheet.create({
//   container: {
//     paddingTop: 10,
//     paddingHorizontal: 15,
//     backgroundColor: "#fff",
//     flex: 1
//   },
//   mainTitle: {
//     color: "#000",
//     fontSize: 30,
//     fontWeight: "semibold",
//     marginBottom: 5
//   },
//   movieTitle: {
//     color: "red",
//     fontSize: 30,
//     fontStyle: "italic",
//   },
//   welcomeText: {
//     color: "grey"
//   },
//   section: {
//     marginBottom: 30
//   },
//   sectionTitle: {
//     color: "#fff",
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 10
//   },
//   movieList: {
//     gap: 20
//   },
//   bannerItem: {
//     flex: 1,
//     height: 200,
//     paddingVertical: 5,
//     position: "relative"
//   },
//   image:{
//     width: 120,
//     height: 180,
//     borderRadius: 8
//   },
//   itensPerdidos: {
//     fontSize: 20,
//     fontWeight: "bold"
//   }
// })