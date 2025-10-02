import { useEffect, useState } from 'react';
import { 
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Button,
  TouchableOpacity,
  ListRenderItem,
  FlatList,
  Image
} from 'react-native';
import { SectionSkills } from './components/Section';
import { HeaderProfile } from './components/HeaderProfile';
import { TaskList } from './components/TaskList';

type Skill ={
  id: string;
  name: string;
}

const skills: Skill[] = [
  { id: '1', name: 'JavaScript' },
  { id: '2', name: 'TypeScript' },
  { id: '3', name: 'React' },
];


type Hobby = {
  id: string;
  name: string;
  icon: string;
}

const hobbies: Hobby[] = [
  { 
    id: '1',
    name: 'Videojuegos',
    icon: '🎮' 
  },

  { 
    id: '2',
    name: 'Cantar',
    icon: '🎤' 
  },
  { 
    id: '3',
    name: 'Cinematografia',
    icon: '🎬' 
  },
  { 
    id: '4',
    name: 'Viajar',
    icon: '✈️'
  },
  { 
    id: '5',
    name: 'Gym',
    icon: '🏋️‍♂️'
  },
  { 
    id: '6',
    name: 'Musica',
    icon: '🎵'
  }

];
const renderHobby: ListRenderItem<Hobby> = ({ item }) => {
  return (
    <View style = {styles.hobbyCard}>
      <Text style = {styles.iconText}>{item.icon}</Text>
      <Text style = {styles.hobbyName}>{item.name}</Text>
    </View>
  );
};

type task = {
  id: string;
  title: string;
  completed: boolean;
  description: string;
}

const initialTasks: task[] = [
  {
    id: '1',
    title: 'Aprender React Native',
    completed: false,
    description: 'Hacer lo que el Paul dice en el curso'
  },
  {
    id: '2',
    title: 'Ir al gym',
    completed: false,
    description: 'Hacer pierna'
  },
  {
    id: '3',
    title: 'Filmar video',
    completed: false,
    description: 'Filmar video para mi canal de YouTube cinematico'
  }
];


  
const renderTask: ListRenderItem<task> = ({ item }) => {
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


export default function App() {
  const [tasks, setTasks] = useState<task[]>(initialTasks);
  const completedCount = tasks.filter(task => task.completed).length;


  const handleToggleTask = (id: string) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <HeaderProfile />
        <SectionSkills
          title="Habilidades"
          description="Estas son algunas de mis habilidades">
            <View style={styles.skillGroup}>
          {skills.map((skill) => { 
            return <View style={styles.skill} key={skill.id}>
              <Text>{skill.name}</Text>
            </View>
          })}
          </View>
        </SectionSkills>

        <SectionSkills
          title="Hobbies"
          description="Mis pasartiempos favoritos">
          <FlatList
            data={hobbies}
            horizontal
            renderItem={renderHobby}
          />
        </SectionSkills>
        <SectionSkills
          title="Task"
          description={`Mis tareas pendientes ${completedCount}/${tasks.length}`}>
          <TaskList tasks={tasks} onCompleteTask={handleToggleTask} />
        </SectionSkills>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#efeff5ff",
  },
  content: { padding: 20   },
  header: { marginBottom: 24 },
  greeting: { fontSize: 16, color: "#475569", fontWeight: "600" },
  heroTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a",
    marginTop: 4,
  },
  heroSubtitle: { 
    marginTop: 10, 
    color: "#475569", 
    lineHeight: 20 
  },
    card: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 20,
    marginBottom: 28,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,//  z-index 
    borderWidth: 1,
    borderColor: "#dae1eaff",
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#5659e9ff",
    alignSelf: "center",
  },
  cardInfo: { marginTop: 16, alignItems: "center" },
  cardRole: {
    color: "#1e293b",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  cardMeta: { marginTop: 4, color: "#64748b" },
  likeButton: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#697793ff",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  likeEmoji: { fontSize: 18 },
  likeText: {
    color: "#f3ececff",
    fontWeight: "700",
    fontSize: 16,
    marginLeft: 12,
  },
  section:{
    marginBottom: 20,
  },
  skillGroup: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  skill: {
    paddingHorizontal: 10,
    backgroundColor: '#e0e7ff',
    borderRadius: 20,
    paddingVertical: 5,
    marginHorizontal: 3,
  },

  hobbyCard: {
    backgroundColor: '#f1f3f8ff',
    borderRadius: 10,
    padding: 20,
    margin: 10,
    alignItems: 'center',
    width: 160,
    height: 120,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: "#dae1eaff",
  },
  hobbyIcon: {
    fontSize: 40,
  },
  iconText: {
    fontSize: 40,
    marginBottom: 8,
  },
  hobbyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#b9abb2ff',
  },
  taskCard: {
    backgroundColor: 'white',
    borderColor: '#e0e7ff',
    borderRadius: 10,
    padding: 20,
    marginVertical: 10,
    borderWidth: 1,
    shadowColor: "#000",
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
    textDecorationLine: 'line-through',
  },  

});


