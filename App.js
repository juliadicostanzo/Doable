import { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, Alert } from 'react-native';
import { db, auth } from './firebaseConfig.js';
import { initializeUser } from './utils/initializeUser.js';
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
  query,
  where,
  getDocs
} from 'firebase/firestore';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Ionicons from '@expo/vector-icons/Ionicons';

import { HomeScreen } from './screens/HomeScreen.js';
import { CalendarScreen } from './screens/CalendarScreen.js';
import { AddTaskScreen } from './screens/AddTaskScreen.js';
import { AllTasksScreen } from './screens/AllTasksScreen.js';
import { ListsScreen } from './screens/ListsScreen.js';
import { ListDetailScreen } from './screens/ListDetailScreen.js';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export default function App() {

  // Tasks
  const [tasks, setTasks] = useState([ ]);

  // Lists
  const [lists, setLists] = useState([]);

  const [userId, setUserId] = useState(null);

  const [tasksLoaded, setTasksLoaded] = useState(false);
  const [listsLoaded, setListsLoaded] = useState(false);

  const [error, setError] = useState(null);
  // Authenticate the user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async user => {
      try {
        if (user) {
          // Create starter data if this is a new user
          await initializeUser(user.uid);
          setUserId(user.uid);
        } else {
          setUserId(null);
          // Automatically sign in anonymously
          await signInAnonymously(auth);
        }
      } catch (error) {
        console.error(error);
        setError(error.message);
      }
    });
    return unsubscribe;
  }, []);

  // Retrieve tasks and lists from Firebase
  useEffect(() => {

    if (!userId) {
      return;
    }

    setTasksLoaded(false);
    setListsLoaded(false);

    // Reference to user's tasks collection
    const tasksRef = collection(
      db, 'users', userId, 'tasks'
    );

    // Reference to user's lists collection
    const listsRef = collection(
      db, 'users', userId, 'lists'
    );

    // Listen for changes to tasks
    const unsubscribeTasks = onSnapshot(
      tasksRef,
      snapshot => {
        const firebaseTasks = snapshot.docs.map(document => ({
          ...document.data(),
          id: document.id
        }));

        setTasks(firebaseTasks);
        setTasksLoaded(true);
      },
      error => {
        console.error(error);
        setError(error.message);
      }
    );

    // Listen for changes to lists
    const unsubscribeLists = onSnapshot(
      listsRef,
      snapshot => {
        const firebaseLists = snapshot.docs.map(document => ({
          ...document.data(),
          id: document.id
        }));
        setLists(firebaseLists);
        setListsLoaded(true);
      },
      error => {
        console.error(error);
        setError(error.message);
      }
    );

    // Stop listening when the effect is cleaned up
    return () => {
      unsubscribeTasks();
      unsubscribeLists();
    };
  }, [userId]);

  
  // Function to add a task
  const addTask = async (newTask) => {
    try {
      const taskToAdd = {
        title: newTask.title,
        list: newTask.list,
        dueDate: newTask.dueDate,
        time: newTask.time,
        location: newTask.location || '',
        notes: newTask.notes || '',
        completed: false
      };
      await addDoc(
        collection(db, 'users', userId, 'tasks'),
        taskToAdd
      );
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Unable to add task.');
    }
  };

  // Function to add a list
  const addList = async (newList) => {
    try {
      await addDoc(
        collection(db, 'users', userId, 'lists'),
        {
          name: newList.name,
          color: newList.color
        }
      );
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Unable to add list.');
    }
  };

  // Function to toggle task completion
  const toggleTaskCompleted = async (taskId) => {
    try {
      // Find the task
      const task = tasks.find(task => task.id === taskId);
      if (task) {
        const taskRef = doc(
          db, 'users', userId, 'tasks', taskId
        );
        await updateDoc(taskRef, {
          completed: !task.completed
        });
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Unable to update task.');
    }
  };

  // Function to delete a task
  const deleteTask = async (taskId) => {
    try {
      const taskRef = doc(
        db, 'users', userId, 'tasks', taskId
      );
      await deleteDoc(taskRef);
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Unable to delete task.');
    }
  };

  // Function to edit a list
  const editList = async (
    listId,
    oldName,
    updatedName,
    updatedColor
  ) => {
    try {
      const batch = writeBatch(db);
      // Reference to the list
      const listRef = doc(
        db, 'users', userId, 'lists', listId
      );
      // Update the list
      batch.update(listRef, {
        name: updatedName,
        color: updatedColor
      });
      // Find tasks belonging to the old list name
      const tasksRef = collection(
        db, 'users', userId, 'tasks'
      );
      const matchingTasks = query(
        tasksRef,
        where('list', '==', oldName)
      );
      const snapshot = await getDocs(matchingTasks);
      // Update the list name for each matching task
      snapshot.docs.forEach(taskDoc => {
        batch.update(taskDoc.ref, {
          list: updatedName
        });
      });
      // Save all changes together
      await batch.commit();
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Unable to edit list.');
    }
  };


  // Function to delete a list
  const deleteList = async (listId, listName) => {
    try {
      const batch = writeBatch(db);
      // Reference to the list
      const listRef = doc(
        db, 'users', userId, 'lists', listId
      );
      // Delete the list
      batch.delete(listRef);
      // Find tasks belonging to the list
      const tasksRef = collection(
        db, 'users', userId, 'tasks'
      );
      const matchingTasks = query(
        tasksRef,
        where('list', '==', listName)
      );
      const snapshot = await getDocs(matchingTasks);
      // Delete all associated tasks
      snapshot.docs.forEach(taskDoc => {
        batch.delete(taskDoc.ref);
      });
      // Save all deletions together
      await batch.commit();
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Unable to delete list.');
    }
  };

  function ListsNavigator() {
    return (
      <Stack.Navigator>
        <Stack.Screen name="ListsScreen" options={{ headerShown: false }} >
          {(props) => (
            <ListsScreen
              navigation={props.navigation}
              route={props.route}
              lists={lists} // pass lists array
              onAddList={addList} // pass func to add list
              tasks={tasks} // pass tasks array
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="ListDetailScreen" options={{ headerShown: false }}> 
          {(props) => (
            <ListDetailScreen
              navigation={props.navigation}
              route={props.route}
              tasks={tasks} // passtasks array
              lists={lists}
              onToggleTaskComplete={toggleTaskCompleted} // pass func to toggle task completed/uncompleted
              onAddTask={addTask} // pass func to add task
              onDeleteTask={deleteTask}
              onEditList={editList} // pass func to edit list
              onDeleteList={deleteList}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    );
  }

  // Display an error if Firebase cannot connect
  if (error) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
      }}>
        <Text>Unable to load Doable.</Text>
        <Text>{error}</Text>
      </View>
    );
  }

  // Wait until Firebase data is loaded
  if (!userId || !tasksLoaded || !listsLoaded) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white'
      }}>

        <Text style={{
          fontSize: 40,
          fontWeight: 'bold',
          color: '#2d68e9',
          marginBottom: 20
        }}>
          Doable
        </Text>

        <ActivityIndicator
          size="large"
          color="#2d68e9"
        />

        <Text style={{ marginTop: 15 }}>
          Loading your tasks...
        </Text>

      </View>
    );
  }
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false, // Hides built in header
          
          tabBarIcon: ({ focused, color }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } 
            else if (route.name === 'Calendar') {
              iconName = focused ? 'calendar' : 'calendar-outline';
            } 
            else if (route.name === 'Add Task') {
              iconName = focused ? 'add-circle' : 'add-circle-outline';
            } 
            else if (route.name === 'All Tasks') {
              iconName = focused ? 'clipboard' : 'clipboard-outline';
            } 
            else if (route.name === 'Lists') {
              iconName = focused ? 'folder' : 'folder-outline';
            }

            return (
              <Ionicons name={iconName} size={22} color={color}/>
            );
          },
          tabBarActiveTintColor: '#2d68e9',
          tabBarInactiveTintColor: 'gray',
        })}
      >

        <Tab.Screen name="Home">
          {(props) => (
            <HomeScreen 
              navigation={props.navigation} 
              tasks={tasks} 
              lists={lists}
              onToggleTaskComplete={toggleTaskCompleted}
              onDeleteTask={deleteTask}
            />
          )}
        </Tab.Screen>
        
        <Tab.Screen name="Calendar">
          {() => (
            <CalendarScreen
              tasks={tasks}
              lists={lists}
              onToggleTaskComplete={toggleTaskCompleted}
              onDeleteTask={deleteTask}
            />
          )}
        </Tab.Screen>
        
        <Tab.Screen name="Add Task">
          {() => (
            // AddTaskScreen is passed the addTask function and lists array as props
            <AddTaskScreen 
            onAddTask={addTask}
            lists={lists}/>
          )}
        </Tab.Screen> 
        
        <Tab.Screen name="All Tasks">
          {() => (
            // AllTasksScreen is passed the tasks array, lists array, and toggleTaskCompleted funciton props
            <AllTasksScreen 
              tasks={tasks} 
              lists={lists}
              onToggleTaskComplete={toggleTaskCompleted}
              onDeleteTask={deleteTask}
            />
          )}
        </Tab.Screen>
        
        <Tab.Screen name="Lists"
          component={ListsNavigator}
        /> 
      </Tab.Navigator>
    </NavigationContainer>
    </GestureHandlerRootView>
  );
}