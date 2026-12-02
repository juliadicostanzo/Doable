import { View, Text, Modal, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { modalStyles } from '../styles/modalStyles.js';

export function ListOptionsModal({ visible, onClose, onEdit, onDelete, color }) {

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
            List Options
          </Text>

          {/* Edit List */}
          <TouchableOpacity
            style={modalStyles.optionButton}
            onPress={onEdit}
          >
            <Ionicons
              name="pencil-outline"
              size={22}
              color={color}
            />

            <Text style={modalStyles.optionText}>
              Edit List
            </Text>
          </TouchableOpacity>


          {/* Delete List */}
          <TouchableOpacity
            style={modalStyles.optionButton}
            onPress={onDelete}
          >
            <Ionicons
              name="trash-outline"
              size={22}
              color="#f1251e"
            />

            <Text style={modalStyles.deleteOptionText}>
              Delete List
            </Text>
          </TouchableOpacity>


          {/* Cancel */}
          <TouchableOpacity
            style={[
              modalStyles.cancelOptionButton,
              { backgroundColor: color }
            ]}
            onPress={onClose}
          >
            <Text style={modalStyles.cancelOptionText}>
              Cancel
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}