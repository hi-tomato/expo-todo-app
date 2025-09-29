import AsyncStorage from "@react-native-async-storage/async-storage";

export const storeData = async (value) => {
  try {
    await AsyncStorage.setItem(
      "todo-storage",
      value ? JSON.stringify(value) : value
    );
  } catch (error) {
    throw new Error("데이터를 저장하는데 있어서 문제가 발생하였습니다.");
  }
};

export const getData = async () => {
  try {
    const todoKeys = await AsyncStorage.getItem("todo-storage");
    return todoKeys !== null ? JSON.parse(todoKeys) : null;
  } catch (error) {
    throw new Error("키 값을 받아오던 중 문제가 발생하였습니다.");
  }
};

export const darkModeData = async (value) => {
  try {
    await AsyncStorage.setItem(
      "todo-darkMode",
      value ? JSON.stringify(value) : value
    );
  } catch (err) {}
};

export const getDarkMode = async () => {
  try {
    const darkModeKeys = await AsyncStorage.getItem("todo-darkMde");
    return darkModeKeys ? JSON.parse(darkModeKeys) : null;
  } catch (err) {}
};
