import { Button, SafeAreaView, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import TodoList from "./TodoList";
import TodoInput from "./TodoInput";
import EmptyTodoList from "./EmptyTodoList";
import useTodoStore from "../store/useTodoStore";

const TodoContainer = () => {
  const [text, setText] = useState<string>("");
  const { addTodos, removeTodos, updateTodos, todos } = useTodoStore();

  const handleAddTodo = () => {
    if (text.trim() === "") {
      alert("할 일을 입력해주세요,");
      return;
    }
    addTodos(text);
    setText("");
  };

  const handleDeleteTodo = (id: number) => removeTodos(id);

  const handleChangeTodo = (id: number, newText: string) =>
    updateTodos(id, newText);

  return (
    <SafeAreaView>
      {todos.length === 0 && <EmptyTodoList />}
      <TodoList
        todoList={todos}
        onDeleteTodo={handleDeleteTodo}
        onUpdateTodo={handleChangeTodo}
      />
      <TodoInput text={text} onChangeText={setText} onAddTodo={handleAddTodo} />
    </SafeAreaView>
  );
};

export default TodoContainer;
