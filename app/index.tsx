import { Stack } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Dimensions,
  FlatList,
  Text,
  TextInput,
  View,
} from "react-native";
import { PieChart } from "react-native-chart-kit";
import {
  addMateriel,
  deleteMateriel,
  getMateriels,
  getStats,
  updateMateriel,
} from "../services/api";

type Materiel = {
  nmateriel: string;
  design: string;
  etat: string;
  quantite: number;
};

export default function Index() {
  const [materiels, setMateriels] = useState<Materiel[]>([]);
  const [stats, setStats] = useState<any>({});
  const screenWidth = Dimensions.get("window").width;
  const [nmateriel, setNmateriel] = useState("");
  const [design, setDesign] = useState("");
  const [etat, setEtat] = useState("");
  const [quantite, setQuantite] = useState("");

  const [editing, setEditing] = useState(false);

  const fetchData = async () => {
    const res = await getMateriels();
    setMateriels(res.data);

    const statData = await getStats();
    setStats(statData);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const resetForm = () => {
    setNmateriel("");
    setDesign("");
    setEtat("");
    setQuantite("");
    setEditing(false);
  };

  const handleAdd = async () => {
    await addMateriel({
      nmateriel: Date.now().toString(),
      design,
      etat,
      quantite: parseInt(quantite),
    });

    resetForm();
    fetchData();
  };

  const handleUpdate = async () => {
    await updateMateriel({
      nmateriel,
      design,
      etat,
      quantite: parseInt(quantite),
    });

    resetForm();
    fetchData();
  };

  const handleDelete = (id: string) => {
    Alert.alert("Confirmation", "Supprimer ?", [
      { text: "Annuler" },
      {
        text: "Oui",
        onPress: async () => {
          await deleteMateriel(id);
          fetchData();
        },
      },
    ]);
  };

  const handleEdit = (item: Materiel) => {
    setNmateriel(item.nmateriel);
    setDesign(item.design);
    setEtat(item.etat);
    setQuantite(item.quantite.toString());
    setEditing(true);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Gestion Matériel</Text>
      <Stack.Screen options={{ title: "Projet 24: Gestion Matériel" }} />
      {/* FORM */}
      <TextInput
        placeholder="Design"
        value={design}
        onChangeText={setDesign}
        style={{ borderWidth: 1, marginVertical: 5 }}
      />

      <TextInput
        placeholder="Etat"
        value={etat}
        onChangeText={setEtat}
        style={{ borderWidth: 1, marginVertical: 5 }}
      />

      <TextInput
        placeholder="Quantité"
        value={quantite}
        onChangeText={setQuantite}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginVertical: 5 }}
      />
      <PieChart
        data={[
          {
            name: "Bon",
            population: stats.bon || 0,
            color: "green",
            legendFontSize: 12,
          },
          {
            name: "Mauvais",
            population: stats.mauvais || 0,
            color: "red",
            legendFontSize: 12,
          },
          {
            name: "Abimé",
            population: stats.abime || 0,
            color: "orange",
            legendFontSize: 12,
          },
        ]}
        width={screenWidth}
        height={220}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        chartConfig={{
          backgroundColor: "#ffffff",

          color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
        }}
      />
      {editing ? (
        <>
          <Button title="Modifier" onPress={handleUpdate} />
          <Button title="Annuler" onPress={resetForm} />
        </>
      ) : (
        <Button title="Ajouter" onPress={handleAdd} />
      )}

      {/* LISTE */}
      <FlatList
        data={materiels}
        keyExtractor={(item) => item.nmateriel}
        renderItem={({ item }) => (
          <View style={{ borderBottomWidth: 1, marginVertical: 10 }}>
            <Text>{item.design}</Text>
            <Text>{item.etat}</Text>
            <Text>{item.quantite}</Text>

            <Button title="Modifier" onPress={() => handleEdit(item)} />
            <Button
              title="Supprimer"
              onPress={() => handleDelete(item.nmateriel)}
            />
          </View>
        )}
      />

      {/* STATS */}
      <View style={{ marginTop: 20 }}>
        <Text>Total: {stats.total}</Text>
        <Text>Bon: {stats.bon}</Text>
        <Text>Mauvais: {stats.mauvais}</Text>
        <Text>Abimé: {stats.abime}</Text>
      </View>
    </View>
  );
}
