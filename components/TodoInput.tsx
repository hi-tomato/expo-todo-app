import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import styled from "styled-components/native";

interface Props {
  text: string;
  onChangeText: (t: string) => void;
  onAddTodo: () => void;
}

const Container = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

const InputView = styled.TextInput`
  flex: 1;
  height: 40px;
  padding: 8px;
  background-color: white;
  border: 1px solid #ccc;
`;

const InputButton = styled.TouchableOpacity`
  background-color: #007bff;
  padding: 8px 16px;
  border-radius: 4px;
`;

const ButtonText = styled.Text`
  color: white;
  font-weight: bold;
`;

const TodoInput = ({ text, onChangeText, onAddTodo }: Props) => {
  const handleAddTodo = () => {
    if (text.trim() === "") {
      alert("할 일을 입력해주세요.");
      return;
    }
    onAddTodo();
  };

  return (
    <Container>
      <InputView
        placeholder="오늘의 할 일을 적어주세요!"
        value={text}
        onChangeText={onChangeText}
      />
      <InputButton onPress={handleAddTodo}>
        <ButtonText>추가</ButtonText>
      </InputButton>
    </Container>
  );
};

export default TodoInput;
