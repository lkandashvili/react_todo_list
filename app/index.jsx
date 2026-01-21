import { View, Text, TextInput, TouchableOpacity, FlatList } from "react-native";
import { useEffect, useState } from "react";

import TodoItem from "./components/todoItem";
import { loadTodos, saveTodos } from "./storage/todoStorage";
import { styles } from "./styles/todoStyles";

export default function Index() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // Load todos on app start
  useEffect(() => {
    const init = async () => {
      const storedTodos = await loadTodos();
      setTodos(storedTodos);
    };
    init();
  }, []);

  // CREATE
  const addTodo = async () => {
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now().toString(),
      title: text,
      completed: false,
    };

    const updated = [...todos, newTodo];
    setTodos(updated);
    await saveTodos(updated);
    setText("");
  };

  // UPDATE
  const toggleTodo = async (id) => {
    const updated = todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );

    setTodos(updated);
    await saveTodos(updated);
  };

  // DELETE
  const deleteTodo = async (id) => {
    const updated = todos.filter((todo) => todo.id !== id);
    setTodos(updated);
    await saveTodos(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TODO List</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a task"
          value={text}
          onChangeText={setText}
        />

        <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        )}
      />
    </View>
  );
}
