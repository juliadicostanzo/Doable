import {View, Text, Modal, TextInput, TouchableOpacity } from 'react-native';
import { modalStyles } from '../styles/modalStyles';

export function AddTaskModal({
  visible,
  onClose,
  taskName,
  setTaskName,
  taskDate,
  setTaskDate,
  taskTime,
  setTaskTime,
  onSave,
  color
}) {
    return (
        <Modal
            transparent={true}
            visible={visible}
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={modalStyles.modalBackground}>
                <View style={modalStyles.modalBox}>

                <Text style={modalStyles.modalTitle}>Add Task</Text>

                <Text style={modalStyles.inputLabel}>Task Name</Text>

                <TextInput
                    style={modalStyles.inputBox}
                    placeholder="Enter task name"
                    value={taskName}
                    onChangeText={setTaskName}
                />

                <Text style={modalStyles.inputLabel}>Due Date</Text>

                <TextInput
                    style={modalStyles.inputBox}
                    placeholder="MM/DD/YY"
                    value={taskDate}
                    onChangeText={setTaskDate}
                />

                <Text style={modalStyles.inputLabel}>Time</Text>

                <TextInput
                    style={modalStyles.inputBox}
                    placeholder="3:30 PM"
                    value={taskTime}
                    onChangeText={setTaskTime}
                />

                <View style={modalStyles.modalButtons}>

                    <TouchableOpacity
                    style={modalStyles.cancelButton}
                    onPress={onClose}
                    >
                    <Text>Cancel</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                    style={[
                        modalStyles.saveButton,
                        { backgroundColor: color }
                    ]}
                    onPress={onSave}
                    >
                    <Text style={modalStyles.saveButtonText}>
                        Save
                    </Text>
                    </TouchableOpacity>

                </View>

                </View>
            </View>
        </Modal>
    );
}