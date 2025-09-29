import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import styled from "styled-components/native";

interface Props {
  todoList: {
    id: number;
    text: string;
    status: boolean;
  }[];
  onDeleteTodo: (id: number) => void;
  onUpdateTodo: (id: number, newText: string) => void;
}

const TodoContainer = styled.View`
  padding: 4px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const TodoText = styled.Text`
  font-size: 18px;
  flex: 1;
`;

const ChangeContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
`;
const ChangeInput = styled.TextInput`
  flex: 1;
  border-radius: 8px;
  padding-left: 20px;
  background-color: #fff;
`;

const TodoItem = ({ todoList, onDeleteTodo, onUpdateTodo }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [text, setText] = useState("");
  const handleUpdateText = (text: string) => {
    setText(text);
  };

  return (
    <>
      {todoList.map((todo) => (
        <TodoContainer key={todo.id}>
          <TodoText>{todo.text}</TodoText>
          <Button title="삭제" onPress={() => onDeleteTodo(todo.id)} />
          <Button
            title="수정"
            onPress={() => {
              setEditingId(todo.id);
              setText(todo.text);
              setIsEditing(true);
            }}
          />
        </TodoContainer>
      ))}

      {isEditing && (
        <ChangeContainer>
          <ChangeInput
            value={text}
            placeholder="수정할 내용을 입력해주세요."
            onChangeText={handleUpdateText}
          />
          <Button
            title="완료"
            onPress={() => {
              if (editingId) {
                onUpdateTodo(editingId, text);
                setEditingId(null);
                setIsEditing(false);
              }
            }}
          />
        </ChangeContainer>
      )}
    </>
  );
};

export default TodoItem;
