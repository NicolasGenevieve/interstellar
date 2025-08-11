import { StatusBar } from "expo-status-bar";
import {
  Platform,
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import Constants from "expo-constants";
import image from "./assets/image/logo-lmdb.png";
import movieImg from "./assets/image/movie.jpg";
import AntDesign from "@expo/vector-icons/AntDesign";
import Matthew from "./assets/image/Matthew.webp";
import Anne from "./assets/image/Anne.webp";
import Jessica from "./assets/image/Jessica.jpg";

export default function App() {
  return (
    <ScrollView
      style={{
        backgroundColor: "#1D1D1D",
        flex: 1,
      }}
    >
      <StatusBar style="light" backgroundColor="#1D1D1D" />

      <View style={styles.header}>
        <Image source={image} style={styles.logo} />
      </View>
      <View style={styles.container}>
        <Text style={styles.title}>Interstellar</Text>
        <Text style={styles.info}>
          2014 PG-13 2h49 Adventure, Drama, Sci-Fi
        </Text>
        <View style={styles.movie}>
          <View style={styles.movieImgContainer}>
            <Image source={movieImg} style={styles.movieImg} />
          </View>
          <View style={styles.descContainer}>
            <Text style={styles.desc}>
              A team of explorer travel through a wormhole in space in an
              attempt to ensure humanity's survival
            </Text>
            <TouchableOpacity style={styles.bouton}>
              <Text style={{ color: "white", fontWeight: "bold" }}>
                + ADD TO WATCHLIST
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.iconContainer}>
          <View style={styles.iconRate}>
            <AntDesign name="star" size={24} color="#E6B91E" />
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontWeight: "bold", color: "white" }}>8.6</Text>
              <Text style={{ color: "white" }}>/10</Text>
            </View>
            <Text style={{ color: "grey" }}>1.1M</Text>
          </View>
          <View style={styles.iconRate}>
            <AntDesign name="staro" size={24} color="white" />
            <Text style={{ fontWeight: "bold", color: "white" }}>
              RATE THIS
            </Text>
          </View>
          <View style={styles.iconRate}>
            <View
              style={{
                height: 20,
                width: 20,
                backgroundColor: "#62C74F",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>74</Text>
            </View>
            <Text style={{ fontWeight: "bold", color: "white" }}>
              Metascore
            </Text>
            <Text style={{ color: "grey" }}>46 critic reviews</Text>
          </View>
        </View>
        <View style={styles.titleActorsContainer}>
          <Text style={styles.title2}>Top Billed Cast</Text>
          <Text style={{ color: "#0277BD", fontWeight: "bold", fontSize: 16 }}>
            SEE ALL
          </Text>
        </View>
        <ScrollView
          horizontal={true}
          style={styles.actorsContainer}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 20 }}
        >
          <View style={styles.actorsCards}>
            <View style={styles.actorsCardsImgContainer}>
              <Image source={Matthew} style={styles.actorsCardsImg} />
            </View>
            <View style={styles.actorsDescContainer}>
              <Text
                style={{ color: "white", fontWeight: "bold", fontSize: 15 }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Matthew McConaughey
              </Text>
              <Text style={{ color: "grey" }}>Cooper</Text>
            </View>
          </View>
          <View style={styles.actorsCards}>
            <View style={styles.actorsCardsImgContainer}>
              <Image source={Anne} style={styles.actorsCardsImg} />
            </View>
            <View style={styles.actorsDescContainer}>
              <Text
                style={{ color: "white", fontWeight: "bold", fontSize: 15 }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Anne Hathaway
              </Text>
              <Text style={{ color: "grey" }}>Brand</Text>
            </View>
          </View>
          <View style={styles.actorsCards}>
            <View style={styles.actorsCardsImgContainer}>
              <Image source={Jessica} style={styles.actorsCardsImg} />
            </View>
            <View style={styles.actorsDescContainer}>
              <Text
                style={{ color: "white", fontWeight: "bold", fontSize: 15 }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Jessica Chastain
              </Text>
              <Text style={{ color: "grey" }}>Murph</Text>
            </View>
          </View>
        </ScrollView>
        <View style={styles.staffContainer}>
          <Text style={{ fontWeight: "bold", color: "white", fontSize: 20 }}>
            Director
          </Text>
          <Text style={{ color: "grey", fontSize: 18 }}>Christopher Nolan</Text>
        </View>
        <View style={styles.staffContainer}>
          <Text style={{ fontWeight: "bold", color: "white", fontSize: 20 }}>
            Writers
          </Text>
          <Text style={{ color: "grey", fontSize: 18 }}>
            Jonathan Nolan (written by) and Christopher Nolan (written by)
          </Text>
        </View>
        <View style={{ height: 100 }}></View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 80,
    backgroundColor: "#393939",
    marginTop: Constants.statusBarHeight,
    paddingLeft: 20,
    justifyContent: "center",
  },
  logo: {
    width: 80,
    height: 40,
  },
  container: {
    paddingLeft: 20,
    paddingRight: 20,
  },
  title: {
    color: "white",
    marginTop: 20,
    fontSize: 50,
  },
  info: {
    color: "grey",
    marginTop: 10,
    fontSize: 20,
  },
  movie: {
    marginTop: 20,
    // borderWidth: 3,
    // borderColor: "red",
    // borderStyle: "solid",
    height: 200,
    flexDirection: "row",
    gap: 20,
  },
  movieImgContainer: {
    // borderWidth: 3,
    // borderColor: "yellow",
    // borderStyle: "solid",
    height: 200,
    width: 150,
  },
  movieImg: {
    width: "100%",
    height: "100%",
  },
  desc: {
    color: "white",
    flexWrap: "wrap",
    fontSize: 16,
    lineHeight: 25,
  },
  descContainer: {
    flex: 1,
    // borderWidth: 3,
    // borderColor: "orange",
    // borderStyle: "solid",
    gap: 20,
  },
  bouton: {
    backgroundColor: "#0277BD",
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
  },
  iconContainer: {
    //  borderWidth: 3,
    // borderColor: "orange",
    // borderStyle: "solid",
    paddingTop: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconRate: {
    //  borderWidth: 3,
    // borderColor: "green",
    // borderStyle: "solid",
    height: 80,
    width: 100,
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 5,
  },

  title2: {
    color: "white",
    fontSize: 30,
  },
  titleActorsContainer: {
    marginTop: 10,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  actorsContainer: {
    //   borderWidth: 3,
    // borderColor: "orange",
    // borderStyle: "solid",
    height: 300,
    flexDirection: "row",
  },
  actorsCards: {
    //  borderWidth: 3,
    // borderColor: "red",
    // borderStyle: "solid",
    height: "100%",
    width: 150,
  },
  actorsCardsImgContainer: {
    //  borderWidth: 3,
    // borderColor: "green",
    // borderStyle: "solid",
    height: "80%",
    width: "100%",
  },
  actorsCardsImg: {
    height: "100%",
    width: "100%",
  },
  actorsDescContainer: {
    //   borderWidth: 3,
    // borderColor: "blue",
    // borderStyle: "solid",
    height: "20%",
    width: "100%",
    padding: 10,
    gap: 5,
  },
  staffContainer: {
    paddingTop: 30,
    gap: 10,
  },
});
