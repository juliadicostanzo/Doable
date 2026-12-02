import { StyleSheet } from 'react-native';

export const modalStyles = StyleSheet.create({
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
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  inputLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },

  inputBox: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 10,
    padding: 12,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20,
  },

  cancelButton: {
    padding: 12,
    marginRight: 10,
  },

  saveButton: {
    padding: 12,
    borderRadius: 8,
  },

  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  colorInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  colorPreview: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#cccccc',
    marginRight: 10,
  },

  colorInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 10,
    padding: 12,
  },
  
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 15,
    marginBottom: 8,
  },

  optionText: {
    fontSize: 16,
    marginLeft: 10,
    color: 'black',
    fontWeight: '500',
  },

  deleteOptionText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#f1251e',
    fontWeight: '500',
  },

  cancelOptionButton: {
    alignSelf: 'center',
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 18,
    marginTop: 5,
  },

  cancelOptionText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
})