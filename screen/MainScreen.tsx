import { Button, SafeAreaView, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import TodoContainer from "../components/TodoContainer";
import styled from "styled-components/native";
import { useDarkModeStore } from "../store/useDarkModeStore";

const Title = styled.Text`
  font-size: 40px;
  padding: 8px;
  font-weight: bold;
`;

const Container = styled.View<{ isDarkMode: boolean }>`
  background-color: ${(props) => (props.isDarkMode ? "grey" : "white")};
  font-size: 24px;
  font-weight: normal;
`;

const MainScreen = () => {
  const { isDarkMode, toggleDarkMode } = useDarkModeStore();
  return (
    <SafeAreaView>
      <Button
        title={isDarkMode ? "DarkMode" : "LightMode"}
        onPress={() => toggleDarkMode()}
      />
      <Container isDarkMode={isDarkMode}>
        <Title>Todo App</Title>
        <TodoContainer />
      </Container>
    </SafeAreaView>
  );
};

export default MainScreen;
