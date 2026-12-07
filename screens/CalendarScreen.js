import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Calendar } from 'react-native-calendars';
import { TaskSection } from '../components/TaskSection.js'; 
import { commonStyles } from '../styles/commonStyles.js';

export function CalendarScreen({tasks, lists, onToggleTaskComplete, onDeleteTask}) {
  // Today's date
  const currentDate = new Date();

  // Calendar uses dates in YYYY-MM-DD format
  const today =
    currentDate.getFullYear() +
    '-' +
    String(currentDate.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(currentDate.getDate()).padStart(2, '0');

  // Store which date the user selected on the calendar
  // default: today's date
  const [selectedDate, setSelectedDate] = useState(today);

  // funciton to convert calendar date format (YYYY-MM-DD) to task date format (MM/DD/YY)
  const convertCalendarDate = (dateString) => {
    const [year, month, day] = dateString.split('-');
    return (Number(month) + '/' + Number(day) + '/' + year.slice(-2));
  };

  // convert selected calendar date into the format tasks use
  const selectedTaskDate = convertCalendarDate(selectedDate);

  // Convert selected calendar date string into a JavaScript Date object
  const [selectedYear, selectedMonth, selectedDay] = selectedDate.split('-');

  const selectedDateObject = new Date(
    Number(selectedYear),
    Number(selectedMonth) - 1,
    Number(selectedDay)
  );

  // Format selected date to display above tasks
  const selectedDateString = selectedDateObject.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // function to convert task date and time strings into a JavaScript Date object
  const convertToDateTime = (dateString, timeString) => {
    const [month, day, year] = dateString.split('/');

    const [time, period] = timeString.trim().split(/\s+/);
    let [hour, minute] = time.split(':');

    hour = Number(hour);
    minute = Number(minute);

    // Convert PM times into 24-hour time
    if (period.toUpperCase() === 'PM' && hour !== 12) {
      hour += 12;
    }

    // Convert 12 AM to hour 0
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

  // filter tasks for only the selected date and sort them by time
  // Incomplete tasks for the selected date
  const selectedDateTasks = tasks
    .filter(task => task.dueDate === selectedTaskDate && task.completed == false)
    .sort((a, b) => {
      return (
        convertToDateTime(a.dueDate, a.time) -
        convertToDateTime(b.dueDate, b.time)
      );
    });

  // Completed tasks for the selected date
  const selectedDateCompletedTasks = tasks
    .filter(task => task.dueDate === selectedTaskDate && task.completed == true)
    .sort((a, b) => {
      return (
        convertToDateTime(a.dueDate, a.time) -
        convertToDateTime(b.dueDate, b.time)
      );
    });

  // Create colored dots for tasks on the calendar
  const markedDates = {};

  tasks.forEach(task => {

    // Only display dots for incomplete tasks
    if (task.completed == false) {

      // Convert M/D/YY to YYYY-MM-DD
      const [month, day, year] = task.dueDate.split('/');

      const calendarDate =
        '20' + year + '-' +
        month.padStart(2, '0') + '-' +
        day.padStart(2, '0');

      // Find the list that the task belongs to
      const taskList = lists.find(
        list => list.name === task.list
      );

      // Get the list color
      const taskColor = taskList ? taskList.color : '#2d68e9';

      // If the date does not exist yet, create it
      if (!markedDates[calendarDate]) {
        markedDates[calendarDate] = {
          dots: []
        };
      }

      // Add a dot for the task
      markedDates[calendarDate].dots.push({
        key: task.id,
        color: taskColor,
        selectedDotColor: taskColor //completed: task.completed
      });
    }
  });

  // Highlight the selected date while keeping its dots
  markedDates[selectedDate] = {
    ...markedDates[selectedDate],
    selected: true,
    selectedColor: 'rgba(45, 105, 233, 0.25)',
    selectedTextColor: '#2d68e9',
  };


  return (
    <ScrollView style={commonStyles.pageContainer}>
    
      {/* Page Title */}
      <Text style={commonStyles.pageTitle}>Calendar</Text>

      {/* Calendar */}
      <Calendar
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markingType="multi-dot"
        markedDates={markedDates}
      />

      {/*Selected Date 
      <Text style={styles.selectedDateText}>{selectedDateString}</Text>
      */}
        {/* To Do Tasks */}
        <Text style={styles.sectionTitle}>To Do</Text>

        {selectedDateTasks.length === 0 ? (
          <View style={styles.taskContainer}>
            <Text style={styles.noTasksText}>
              {selectedDateCompletedTasks.length > 0
                ? 'All done for the day!'
                : 'No tasks due!'}
            </Text>
          </View>
        ) : (
          <TaskSection
            tasks={selectedDateTasks}
            lists={lists}
            showDueDate={false}
            onToggleTaskComplete={onToggleTaskComplete}
            onDeleteTask={onDeleteTask}
          />
        )}

        {/* Completed Tasks */}
        {selectedDateCompletedTasks.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>
              Completed
            </Text>

            <TaskSection
              tasks={selectedDateCompletedTasks}
              lists={lists}
              showDueDate={false}
              onToggleTaskComplete={onToggleTaskComplete}
              onDeleteTask={onDeleteTask}
            />
          </>
        )}
      
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  selectedDateText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  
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
    width: '100%',
    marginBottom: 25,
  },

  divider: {
    height: 1,
    backgroundColor: '#dddddd',
    marginVertical: 10,
  },

  noTasksText: {
    textAlign: 'center',
    fontSize: 16,
    color: 'gray',
    paddingVertical: 10,
  },

});