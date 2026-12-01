import { View, Text, StyleSheet, TouchableOpacity, Modal} from 'react-native';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

export function Task({ task, color, showDueDate=true, showList=true, onPress, onDelete}) {
  
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const renderRightActions = () => {
    return (
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => setDeleteModalVisible(true)}
      >
        <Ionicons
          name="trash-outline"
          size={18}
          color="white"
        />

        <Text style={styles.deleteText}>
          Delete
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <>
      <Swipeable renderRightActions={renderRightActions}>
        <TouchableOpacity style={styles.taskRow} onPress={onPress}>
          
          {/* Button */}
          <Ionicons
            name={task.completed ? "radio-button-on" : "radio-button-off"}
            size={24}
            color={color}
            style={styles.completeButton}
          />
          
          <View style={styles.taskLeft}>
            <Text style={styles.taskTitle}>{task.title}</Text>
            {showList && (<Text style={styles.taskList}>{task.list}</Text>)}
          </View>

          <View style={styles.taskRight}>
            {showDueDate && (<Text style={styles.taskDate}>{task.dueDate}</Text>)}
            <Text style={styles.taskTime}>{task.time}</Text>
            {/* <Text style={styles.arrow}>›</Text> */}
          </View>

        </TouchableOpacity>
      </Swipeable>
      {/* Delete Confirmation Modal */}
      <Modal
        transparent={true}
        visible={deleteModalVisible}
        animationType="fade"
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.modalBackground}>

          <View style={styles.modalBox}>

            <Text style={styles.modalTitle}>
              Delete Task?
            </Text>

            <Text style={styles.modalText}>
              Are you sure you want to delete this task?
              Once deleted, it cannot be recovered.
            </Text>

            <View style={styles.modalButtons}>

              {/* Back Button */}
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text style={styles.backButtonText}>
                  Back
                </Text>
              </TouchableOpacity>


              {/* Delete Button */}
              <TouchableOpacity
                style={styles.confirmDeleteButton}
                onPress={() => {
                  onDelete();
                  setDeleteModalVisible(false);
                }}
              >
                <Text style={styles.confirmDeleteText}>
                  Delete
                </Text>
              </TouchableOpacity>

            </View>

          </View>

        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  taskRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingRight: 6,
  },

  taskLeft: {
    flex: 1,
  },
  
  taskTitle: {
    fontSize: 16,
  },

  taskList: {
    fontSize: 14,
    marginTop: 2,
  },

  taskRight: {
    alignItems: 'flex-end',
  },

  taskDate: {
    fontSize: 14,
  },

  taskTime: {
    fontSize: 14,
    marginTop: 2,
  },

  completeButton: {
    marginRight: 10,
  },

  arrow: {
    fontSize: 28,
    marginLeft: 15,
  },

  deleteButton: {
    backgroundColor: '#f1251e',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    borderRadius: 8,
  },

  deleteText: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
    marginLeft: 3,
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  backButton: {
    padding: 12,
    marginRight: 10,
  },

  backButtonText: {
    fontSize: 16,
  },

  confirmDeleteButton: {
    backgroundColor: '#f1251e',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },

  confirmDeleteText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});