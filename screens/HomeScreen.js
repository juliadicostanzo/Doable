import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Image} from 'react-native';
import { TaskSection } from '../components/TaskSection.js';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFonts } from 'expo-font';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito';
//import { DancingScript_500Medium } from '@expo-google-fonts/dancing-script';
import { Satisfy_400Regular } from '@expo-google-fonts/satisfy';
import { PatrickHand_400Regular } from '@expo-google-fonts/patrick-hand';
import { commonStyles } from '../styles/commonStyles.js';

export function HomeScreen({ navigation, tasks, lists, onToggleTaskComplete, onDeleteTask }) {

  const [fontsLoaded] = useFonts({
    Nunito_800ExtraBold,
    Satisfy_400Regular,
    PatrickHand_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  const currentDate = new Date();

  const todayDateString = currentDate.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const todayDueDate =
    String(currentDate.getMonth() + 1)+ '/' +
    String(currentDate.getDate())+ '/' +
    String(currentDate.getFullYear()).slice(-2);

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

  //filter only tasks due today and sort them by the time they are due
  const todayTasks = tasks.filter(task => task.dueDate === todayDueDate && task.completed == false).sort((a, b) => {
    return (
      convertToDateTime(a.dueDate, a.time) -
      convertToDateTime(b.dueDate, b.time)
    );
  });

  const todayCompletedTasks = tasks.filter(task => task.dueDate === todayDueDate && task.completed).sort((a, b) => {
    return (
      convertToDateTime(a.dueDate, a.time) -
      convertToDateTime(b.dueDate, b.time)
    );
  });
  
  const allTasksCount = todayTasks.length + todayCompletedTasks.length;
  const completedTaskPercent = allTasksCount === 0 ? '0%' : todayCompletedTasks.length / allTasksCount * 100 + '%';
      
  return (
    <ScrollView style={commonStyles.pageContainer}>
      
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/Doable_logo.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>

      {/* Today's Progress Section */}
      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.sectionTitle}> Today's Progress</Text>
          {/* Today's Date */}
          <View style={styles.dateContainer}>
           <Text style={styles.dateText}>{todayDateString}</Text>
          </View>
        </View>
        
        <View style={styles.progressBarBackground}>
          <View 
            style={{
              backgroundColor: '#2d68e9', 
              height: '100%', 
              width: completedTaskPercent
            }}
          />
        </View>

        {allTasksCount.length === 0 ? (
          <Text style={styles.progressText}>No tasks due today!</Text>
        ) : (
          <Text style={styles.progressText}> 
            {todayCompletedTasks.length} of {allTasksCount} tasks complete 
          </Text>
        )}
      </View>  
      {/* Progress Section End */}

      {/* Today's Tasks */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}> To do </Text>
        <TouchableOpacity style={styles.viewAllContainer} onPress={() => navigation.navigate('All Tasks')}>
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="chevron-forward-outline" size={18} color='black' />
          {/*<Text style={styles.viewAllArrow}>›</Text>*/}
        </TouchableOpacity>
      </View>

        {todayTasks.length === 0 ? (
          <View style={styles.taskContainer}>
            <Text style={styles.noTasksText}> 
              {todayCompletedTasks.length > 0
              ? 'All done for the day!'
              : 'No tasks due today!'}
            </Text>
          </View>
        ) : (
          <TaskSection
            tasks={todayTasks}
            lists={lists}
            showDueDate={false}
            onToggleTaskComplete={onToggleTaskComplete}
            onDeleteTask={onDeleteTask}
          />
        )}
        {/* Task End */}

        {/* Today's Completed Tasks */}
        {todayCompletedTasks.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>
              Completed 
            </Text>

            <TaskSection
              tasks={todayCompletedTasks}
              lists={lists}
              showDueDate={false}
              onToggleTaskComplete={onToggleTaskComplete}
              onDeleteTask={onDeleteTask}
            />
          </>
        )}
      
        {/* <StatusBar style="auto" /> */}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  // Logo
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,   
    marginTop: 10,
  },

  logoImage: {
    width: 230,
    height: 70,
  },

  //Progress
  progressContainer: {
    backgroundColor: '#efefef',
    borderRadius: 15,
    padding: 15,
    marginBottom: 25,
  },

  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 0,
  },

  // Date
  dateText: {
    fontSize: 16,
    color: '#1e293b',
  },
  dateContainer: {
    marginBottom: 10,
  },

  progressBarBackground: {
    height: 12,
    backgroundColor: '#dddddd',
    borderRadius: 6,
    overflow: 'hidden',
  },

  noTasksText: {
    textAlign: 'center',
    fontSize: 16,
    color: 'gray',
    paddingVertical: 10,
  },

  progressText: {
    marginTop: 8,
    fontSize: 14,
  },

  // Today's Progress, To Do's
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  // Today's Tasks & View all container
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // View all >
  viewAllContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  viewAllText: {
    fontSize: 14,
    marginRight: 6,
  },

  viewAllArrow: {
    fontSize: 24,
  },

  taskContainer: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 12,
    padding: 12,
    marginBottom: 25,
  },

  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  completeButton: {
    marginRight: 10,
  },

  taskContent: {
    flex: 1,
  },

  divider: {
    height: 1,
    backgroundColor: '#dddddd',
    marginVertical: 10,
  },
  
});