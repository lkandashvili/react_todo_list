import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../styles/todoStyles";

export default function TodoItem({ item, onToggle, onDelete }) {
  return (
    <View style={styles.todoItem}>
      <TouchableOpacity onPress={() => onToggle(item.id)}>
        <Text
          style={[
            styles.todoText,
            item.completed && styles.completed,
          ]}
        >
          {item.title}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <Text style={styles.delete}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}
