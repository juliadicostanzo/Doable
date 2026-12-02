import {View, Text, Modal, TextInput, TouchableOpacity} from 'react-native';
import { modalStyles } from '../styles/modalStyles.js';

export function EditListModal({
  visible,
  onClose,
  editedListName,
  setEditedListName,
  editedListColor,
  setEditedListColor,
  onSave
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

          <Text style={modalStyles.modalTitle}>Edit List</Text>

          <Text style={modalStyles.inputLabel}>List Name</Text>

          <TextInput
            style={modalStyles.inputBox}
            placeholder="Enter list name"
            value={editedListName}
            onChangeText={setEditedListName}
          />

          <Text style={modalStyles.inputLabel}>List Color</Text>

          <View style={modalStyles.colorInputRow}>

            <View
              style={[
                modalStyles.colorPreview,
                { backgroundColor: editedListColor }
              ]}
            />

            <TextInput
              style={modalStyles.colorInput}
              placeholder="blue"
              value={editedListColor.toLowerCase()}
              onChangeText={setEditedListColor}
            />

          </View>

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
                { backgroundColor: editedListColor }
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