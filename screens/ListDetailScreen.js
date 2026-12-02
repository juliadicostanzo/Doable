import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { TaskSection } from '../components/TaskSection.js'; 
import { commonStyles } from '../styles/commonStyles.js';
import { AddTaskModal } from '../components/AddTaskModal.js';
import { ListOptionsModal } from '../components/ListOptionsModal.js';
import { DeleteListModal } from '../components/DeleteListModal.js';
import { EditListModal } from '../components/EditListModal.js';

export function ListDetailScreen({ route, navigation, tasks, lists, onToggleTaskComplete, onAddTask, onDeleteTask, onEditList, onDeleteList}) {
  const { list } = route.params;

  const currentList = lists.find(
    item => item.id === list.id
  );
  
  // add task 
  const [taskName, setTaskName] = useState('');
  const [taskDate, setTaskDate] = useState('');
  const [taskTime, setTaskTime] = useState('');

  // add task modal
  const [modalVisible, setModalVisible] = useState(false);
  
  // show/hide completed uncompleted tasks
  const [showCompleted, setShowCompleted] = useState(true);
  
  const convertToDateTime = (dateString, timeString) => {
    const [month, day, year] = dateString.split('/');

    const [time, period] = timeString.trim().split(/\s+/);
    let [hour, minute] = time.split(':');

    hour = Number(hour);
    minute = Number(minute);

    if (period.toUpperCase() === 'PM' && hour !== 12) {
      hour += 12;
    }

    if (period.toUpperCase() === 'AM' && hour === 12) {
      hour = 0;
    }

    return new Date(
      2000 + Number(year),
      Number(month) - 1,
      Number(day),
      hour,
      minute
    );
  };

  const saveTask = () => {
      if (taskName === '' || taskDate === '' || taskTime === '') {
        Alert.alert('Error', 'Please enter a task name, date, and time.');
        return;
      }

      if (!/^\d{1,2}\/\d{1,2}\/\d{2}$/.test(taskDate)) {
        Alert.alert('Error', 'Please enter the date in MM/DD/YY format.');
        return;
      }

      if (!/^\d{1,2}:\d{2}\s?(AM|PM)$/i.test(taskTime)) {
        Alert.alert('Error', 'Please enter the time in HH:MM AM/PM format.');
        return;
      }

      const newTask = {
        title: taskName,
        list: currentList.name,
        dueDate: taskDate,
        time: taskTime,
        location: '',
        notes: ''
      };

      onAddTask(newTask);

      setTaskName('');
      setTaskDate('');
      setTaskTime('');
      setModalVisible(false);
    };

  const listTasks = tasks.filter(task => task.list === currentList.name && task.completed == false).sort((a, b) => {
    return (
      convertToDateTime(a.dueDate, a.time) -
      convertToDateTime(b.dueDate, b.time)
    );
  });
  const listCompletedTasks = tasks.filter(task => task.list === currentList.name && task.completed).sort((a, b) => {
    return (
      convertToDateTime(a.dueDate, a.time) -
      convertToDateTime(b.dueDate, b.time)
    );
  });
  const allTasksCount = listTasks.length + listCompletedTasks.length;
  const completedTaskPercent = allTasksCount === 0 ? '0%' : listCompletedTasks.length/allTasksCount * 100 + '%';
  
  // list options modal
  const [listOptionsVisible, setListOptionsVisible] = useState(false);

  // delete list modal
  const [deleteListModalVisible, setDeleteListModalVisible] = useState(false);

  // edit list modal
  const [editListModalVisible, setEditListModalVisible] = useState(false);

  // edit list values
  const [editedListName, setEditedListName] = useState(currentList.name);
  const [editedListColor, setEditedListColor] = useState(currentList.color);

  const saveListEdits = () => {
    if (editedListName.trim() === '') {
      Alert.alert('Error', 'Please enter a list name.');
      return;
    }
    if (editedListColor.trim() === '') {
      Alert.alert('Error', 'Please enter a list color.');
      return;
    }
    onEditList(
      currentList.id,
      currentList.name,
      editedListName.trim(),
      editedListColor.trim().toLowerCase()
    );
    setEditListModalVisible(false);
  };

  return (
    <ScrollView style={commonStyles.pageContainer}>
      
      <View style={styles.listHeader}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons 
          name="arrow-back" 
          size={24} 
          color="black" />
      </TouchableOpacity>
      
      {/* List Name */}
      <Text style={commonStyles.pageTitle}>
        {currentList.name}
      </Text>
      
      {/* Menu button */}
      <TouchableOpacity style={styles.menuButton} onPress={() => setListOptionsVisible(true)}>
        <Ionicons
          name="ellipsis-horizontal"
          size={26}
          color="black"
        />
      </TouchableOpacity>
    </View>

      {/* Progress Section */}
      <View style={styles.progressContainer}>
        <Text style={styles.sectionTitle}>Progress</Text>

        <View style={styles.progressBarBackground}>
          <View style={{backgroundColor: currentList.color, height: '100%', width: completedTaskPercent}} />
        </View>

        <Text style={styles.progressText}> {listCompletedTasks.length} of {allTasksCount} tasks complete </Text>
      </View>

      {/* Task or Calendar View Button Section */}

      {/* Task Section */}
      <View style={styles.headerContainer}>
        <Text style={styles.sectionTitle}>To Do</Text>
        <TouchableOpacity style={styles.addListButton} 
            onPress={() => setModalVisible(true)}
          >
            <Ionicons name="add-circle" size={38} color={currentList.color}/>
          </TouchableOpacity>
      </View>

      {listTasks.length === 0 ? (
      <View style={styles.taskContainer}>
        <Text style={styles.noTasksText}>No tasks</Text>
      </View>
      ) : (
        <TaskSection
          tasks={listTasks}
          color={currentList.color}
          showList={false}
          onToggleTaskComplete={onToggleTaskComplete}
          onDeleteTask={onDeleteTask}
        />
      )}
    

      {/* Completed Task Section */}
      {/* Only show if there is a completed task */}
      {listCompletedTasks.length > 0 && (
      <>
        <View style={styles.completedHeader}>
          <Text style={styles.sectionTitle}>Done</Text>
          
          {/* toggle Show and Hide completed tasks */}
          <TouchableOpacity onPress={() => setShowCompleted(!showCompleted)}>
            <Text style={[styles.hideText, {color: currentList.color}]}>
              {showCompleted ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        </View>

        {showCompleted && (
          <TaskSection
            tasks={listCompletedTasks}
            color={currentList.color}
            showList={false}
            onToggleTaskComplete={onToggleTaskComplete}
            onDeleteTask={onDeleteTask}
          />
        )}
      </>
      )}

      {/* Add task modal */}
      <AddTaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        taskName={taskName}
        setTaskName={setTaskName}
        taskDate={taskDate}
        setTaskDate={setTaskDate}
        taskTime={taskTime}
        setTaskTime={setTaskTime}
        onSave={saveTask}
        color={currentList.color}
      />

      {/* Edit List Modal */}
      <EditListModal
        visible={editListModalVisible}
        onClose={() => setEditListModalVisible(false)}
        editedListName={editedListName}
        setEditedListName={setEditedListName}
        editedListColor={editedListColor}
        setEditedListColor={setEditedListColor}
        onSave={saveListEdits}
      />

      <ListOptionsModal
        visible={listOptionsVisible}
        onClose={() => setListOptionsVisible(false)}
        color={currentList.color}
        onEdit={() => {
          setListOptionsVisible(false);
          setEditedListName(currentList.name);
          setEditedListColor(currentList.color);
          setEditListModalVisible(true);
        }}
        onDelete={() => {
          setListOptionsVisible(false);
          setDeleteListModalVisible(true);
        }}
      />

      <DeleteListModal
        visible={deleteListModalVisible}
        onClose={() => setDeleteListModalVisible(false)}
        listName={currentList.name}
        color={currentList.color}

        onDelete={() => {

          onDeleteList(
            currentList.id,
            currentList.name
          );

          setDeleteListModalVisible(false);

          navigation.goBack();
        }}
      />



    </ScrollView>

  );
}
const styles = StyleSheet.create({
  // Page Container
   backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  progressContainer: {
    backgroundColor: '#efefef',
    borderRadius: 15,
    padding: 15,
    marginBottom: 25,
  },

  progressBarBackground: {
    height: 12,
    backgroundColor: '#dddddd',
    borderRadius: 6,
    overflow: 'hidden',
  },

  progressText: {
    marginTop: 8,
    fontSize: 14,
  },

  // Progress, Task & Completed Tasks
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  taskContainer: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 12,
    padding: 12,
    marginBottom: 25,
  },

  completedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  hideText: {
    fontSize: 16,
    color: '#2d68e9',
    marginBottom: 10,
    //fontWeight: 'bold',
    marginRight: 10,
  },

  noTasksText: {
    textAlign: 'center',
    color: 'gray',
    paddingVertical: 8,
  },

  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 40,
    paddingBottom: 10,
  },

  menuButton: {
    width: 40,
    alignItems: 'flex-end',
    paddingBottom: 10,
  },

});