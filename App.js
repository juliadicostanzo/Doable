import { useState } from 'react';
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

  // Hardcoded Tasks
  const [tasks, setTasks] = useState([
    {id: "1", title: "Lab 7", list: "Mobile", dueDate: "12/2/26", time: "11:59 PM", location: "", notes: "", completed: false},
    {id: "2", title: "Lab 8", list: "Mobile", dueDate: "12/3/26", time: "11:59 PM", location: "", notes: "", completed: false},
    {id: "3", title: "User Testing Analysis", list: "Mobile", dueDate: "12/3/26", time: "12:00 PM", location: "", notes: "", completed: false},
    {id: "4", title: "App Presentation", list: "Mobile", dueDate: "12/4/26", time: "11:59 PM", location: "", notes: "", completed: false},
    {id: "5", title: "PS5", list: "Networks", dueDate: "12/2/26", time: "11:59 PM", location: "", notes: "", completed: false},
    {id: "6", title: "PS6", list: "Networks", dueDate: "12/3/26", time: "11:00 AM", location: "", notes: "", completed: false},
    {id: "7", title: "PS7", list: "Networks", dueDate: "12/7/26", time: "11:59 PM", location: "", notes: "", completed: false},
    {id: "8", title: "PS8", list: "Networks", dueDate: "12/8/26", time: "11:59 PM", location: "", notes: "", completed: false},
    {id: "9", title: "App Presentation", list: "Internship", dueDate: "12/2/26", time: "11:00 AM", location: "", notes: "", completed: false},
    {id: "10", title: "Team meeting", list: "Internship", dueDate: "12/3/26", time: "11:59 PM", location: "", notes: "", completed: false},
    {id: "11", title: "Spint 4", list: "Internship", dueDate: "12/11/26", time: "11:59 PM", location: "", notes: "", completed: false},
    {id: "12", title: "Review sprint 4", list: "Internship", dueDate: "12/12/26", time: "11:59 PM", location: "", notes: "", completed: false},
  ]);
  const [nextId, setNextId] = useState(13);

  // Hardcoded Lists
  const [lists, setLists] = useState([
    { id: "1", name: "Mobile", color: "red" },
    { id: "2", name: "Networks", color: "blue" },
    { id: "3", name: "Internship", color: "green" }
  ]);

  const [nextListId, setNextListId] = useState(4);

  // Function to addTask
  const addTask = (newTask) => { // newTask = task object from addTaskScreen.js
    const taskToAdd = { // Creates final version of task 
      id: String(nextId), // Convert the nextId to a string
      ...newTask, // Copies all other properties from newTask into taskToAdd
      completed: false,
    };
    setTasks([...tasks, taskToAdd]); // Updates tasks array
    setNextId(nextId + 1); // Increases ID counter
  };

  // Function to addList
  const addList = (newList) => { // newList = task object from ListsScreen.js
    const listToAdd = { // Creates final version of list 
      id: String(nextListId), // Convert the nextListId to a string
      ...newList // Copies all other properties from newList into listToAdd
    };
    setLists([...lists, listToAdd]); // Updates lists array
    setNextListId(nextListId + 1); // Increases ID counter
  };

  // Function to toggleTaskCompleted
  const toggleTaskCompleted = (taskId) => { // taskId = task id of the task click
    setTasks( // Updates tasks array
      tasks.map((task) => // Loop through all tasks 
        task.id === taskId // Check if the task id matches the taskId passed in
          ? { ...task, completed: !task.completed} // If it matches, updates task object with completed set to true if false and visa versa
          : task // If it doesn't match, return the task object unchanged
      )
    );
  };

  // Function to delete a task
  const deleteTask = (taskId) => {
    setTasks(
      tasks.filter(task => task.id !== taskId)
    );
  };

  // Function to edit a List (not used yet)
  const editList = (listId, oldName, updatedName, updatedColor) => {
    // Update the list itself
    setLists(
      lists.map((list) =>
        list.id === listId
          ? { ...list, name: updatedName, color: updatedColor }
          : list
      )
    );
    // Update tasks that belonged to the old list name
    setTasks(
      tasks.map((task) =>
        task.list === oldName
          ? { ...task, list: updatedName }
          : task
      )
    );
  };

  // Function to delete a list
  const deleteList = (listId, listName) => {
    // Remove list
    setLists(
      lists.filter(list => list.id !== listId)
    );
    // Remove all tasks that belong to list
    setTasks(
      tasks.filter(task => task.list !== listName)
    );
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