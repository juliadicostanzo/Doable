import { View, Text, Modal, TouchableOpacity } from 'react-native';

import { modalStyles } from '../styles/modalStyles.js';

export function DeleteListModal({
  visible,
  onClose,
  onDelete,
  listName,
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

          <Text style={modalStyles.modalTitle}>
            Delete {listName} List?
          </Text>

          <Text style={modalStyles.modalText}>
            Are you sure you want to delete {listName}?
            All tasks in this list will also be deleted.
            Once deleted, it cannot be recovered.
          </Text>

          <View style={modalStyles.modalButtons}>

            <TouchableOpacity
              style={modalStyles.cancelButton}
              onPress={onClose}
            >
              <Text>Back</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                modalStyles.saveButton,
                { backgroundColor: color } //'#f1251e'
              ]}
              onPress={onDelete}
            >
              <Text style={modalStyles.saveButtonText}>
                Delete
              </Text>
            </TouchableOpacity>

          </View>

        </View>
      </View>
    </Modal>
  );
}