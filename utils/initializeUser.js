import { db } from '../firebaseConfig.js';
import { doc, runTransaction } from 'firebase/firestore';

export async function initializeUser(userId) {

  const userRef = doc(db, 'users', userId);

  // Get today's date
  const currentDate = new Date();

  const todayDueDate =
    String(currentDate.getMonth() + 1) + '/' +
    String(currentDate.getDate()) + '/' +
    String(currentDate.getFullYear()).slice(-2);

  await runTransaction(db, async transaction => {

    const userDoc = await transaction.get(userRef);

    // Only create default data for new users
    if (!userDoc.exists()) {

      // Create user document
      transaction.set(userRef, {
        initialized: true
      });

      // Create default list
      const listRef = doc(
        db, 'users', userId, 'lists', 'starter-list'
      );

      transaction.set(listRef, {
        name: 'My List',
        color: '#2d68e9'
      });

      // Default introductory tasks
      const starterTasks = [
        'Add a task',
        'Change your list name',
        'Customize your list color',
        'Create a new list'
      ];

      // Add introductory tasks to Firebase
      starterTasks.forEach((title, index) => {

        const taskRef = doc(
          db, 'users', userId, 'tasks',
          'starter-task-' + index
        );

        transaction.set(taskRef, {
          title: title,
          list: 'My List',
          dueDate: todayDueDate,
          time: '11:59 PM',
          location: '',
          notes: '',
          completed: false
        });

      });
    }
  });
}