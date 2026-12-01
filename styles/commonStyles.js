import { StyleSheet } from 'react-native';

export const commonStyles = StyleSheet.create({
  
  //AddTask, AllTask, Calendar, Home, ListDetail, Lists
  pageContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 20, // everything on page is 20 pixels from horizontal edge
    paddingTop: 60, // 60 px of space from the bottom of the page
    paddingBottom: 40, // 40 px of space from the bottom of the page
  },

  //AddTask, AllTask, Calendar, ListDetail, Lists
  pageTitle: {
    fontSize: 34,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 15, 
  },


});