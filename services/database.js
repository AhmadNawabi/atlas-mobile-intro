import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';

const STORAGE_KEY = 'activities';

const db = Platform.OS !== 'web' ? SQLite.openDatabase('steptracker.db') : null;

export const database = {
  getActivities: async () => {
    if (Platform.OS === 'web') {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        return json ? JSON.parse(json) : [];
      } catch (e) {
        console.error('Error fetching activities', e);
        return [];
      }
    } else {
      return new Promise((resolve, reject) => {
        db.transaction(tx =>
          tx.executeSql(
            `CREATE TABLE IF NOT EXISTS activities (id TEXT PRIMARY KEY NOT NULL, steps INTEGER, date TEXT);`,
            [],
            () => {
              tx.executeSql(
                `SELECT * FROM activities ORDER BY date DESC;`,
                [],
                (_, { rows }) => resolve(rows._array),
                (_, err) => reject(err)
              );
            }
          )
        );
      });
    }
  },

  addActivity: async (activity) => {
    if (!activity.id) activity.id = Date.now().toString();
    if (Platform.OS === 'web') {
      const activities = await database.getActivities();
      activities.push(activity);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
    } else {
      return new Promise((resolve, reject) => {
        db.transaction(tx => {
          tx.executeSql(
            `CREATE TABLE IF NOT EXISTS activities (id TEXT PRIMARY KEY NOT NULL, steps INTEGER, date TEXT);`
          );
          tx.executeSql(
            `INSERT INTO activities (id, steps, date) VALUES (?, ?, ?);`,
            [activity.id, activity.steps, activity.date],
            (_, result) => resolve(result),
            (_, err) => reject(err)
          );
        });
      });
    }
  },

  deleteActivity: async (id) => {
    if (Platform.OS === 'web') {
      let activities = await database.getActivities();
      activities = activities.filter(a => a.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
    } else {
      return new Promise((resolve, reject) => {
        db.transaction(tx =>
          tx.executeSql(
            `DELETE FROM activities WHERE id = ?;`,
            [id],
            (_, result) => resolve(result),
            (_, err) => reject(err)
          )
        );
      });
    }
  },

  deleteAllActivities: async () => {
    if (Platform.OS === 'web') {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } else {
      return new Promise((resolve, reject) => {
        db.transaction(tx =>
          tx.executeSql(
            `DELETE FROM activities;`,
            [],
            (_, result) => resolve(result),
            (_, err) => reject(err)
          )
        );
      });
    }
  },
};
