import axios from "axios";

const API_URL = "http://192.168.10.21:8080/materiel";

export const getMateriels = () => axios.get(`${API_URL}/`);
export const addMateriel = (data) => axios.post(`${API_URL}/ajout`, data);
export const deleteMateriel = (id) => axios.delete(`${API_URL}/${id}`);
export const updateMateriel = (data) => axios.put(`${API_URL}/`, data);

export const getStats = async () => {
  const [qtt, bon, mauvais, abime] = await Promise.all([
    axios.get(`${API_URL}/qtt`),
    axios.get(`${API_URL}/qttBon`),
    axios.get(`${API_URL}/qttMauvais`),
    axios.get(`${API_URL}/qttAbime`),
  ]);

  return {
    total: qtt.data,
    bon: bon.data,
    mauvais: mauvais.data,
    abime: abime.data,
  };
};
