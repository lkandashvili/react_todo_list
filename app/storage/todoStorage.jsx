import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@todos";

// READ
export const loadTodos = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log("Error loading todos", error);
    return [];
  }
};

// CREATE / UPDATE / DELETE (same save function)
export const saveTodos = async (todos) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.log("Error saving todos", error);
  }
};
