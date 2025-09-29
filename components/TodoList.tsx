import React from "react";
import TodoItem from "./TodoItem";

interface Props {
  todoList: {
    id: number;
    text: string;
    status: boolean;
  }[];
  onDeleteTodo: (id: number) => void;
  onUpdateTodo: (id: number, newText: string) => void;
}

const TodoList = ({ todoList, onDeleteTodo, onUpdateTodo }: Props) => {
  return (
    <TodoItem
      todoList={todoList}
      onDeleteTodo={onDeleteTodo}
      onUpdateTodo={onUpdateTodo}
    />
  );
};

export default TodoList;
