import React from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from 'react-native';

type Task = {
  id: string;
  title: string;
  completed: boolean;
  description: string;
};

interface TaskListProps {
  tasks: Task[];
  onCompleteTask: (id: string) => void;
}

const renderTask = ({ item }: { item: Task }) => {
  const completeTask = () => {
    console.log('Tarea completada :', item.id);
    alert('Tarea completada');
  };

  return (
    <TouchableOpacity activeOpacity={0.6} onPress={completeTask} style={styles.taskCard}>
      <Text style={styles.taskTitle}>{item.title}</Text>
      <Text style={styles.taskDescription}>{item.description}</Text>
    </TouchableOpacity>
  );
};

export function TaskList({ tasks, onCompleteTask }: Readonly<TaskListProps>) {
  const renderTask = ({ item }: { item: Task }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => {
          console.log('Tarea completada :', item.id);
          onCompleteTask(item.id);
        }}
        style={[styles.taskCard, item.completed && styles.taskCompleted]}
      >
        <Text style={[styles.taskTitle, item.completed && styles.taskCompletedText]}>{item.title}</Text>
        <Text style={[styles.taskDescription, item.completed && styles.taskCompletedText]}>{item.description}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={tasks}
      renderItem={renderTask}
      keyExtractor={item => item.id}
    />
  );
}

const styles = StyleSheet.create({
  taskCard: {
    backgroundColor: 'white',
    borderColor: '#e0e7ff',
    borderRadius: 10,
    padding: 20,
    marginVertical: 10,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  taskTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 6,
  },
  taskDescription: {
    fontSize: 16,
    fontWeight: '500',
    color: '#64748b',
  },
  taskCompleted: {
    opacity: 0.5,
  },
  taskCompletedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
});
