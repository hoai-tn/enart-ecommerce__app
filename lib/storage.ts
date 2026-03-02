import AsyncStorage from '@react-native-async-storage/async-storage'
import type { StateStorage } from 'zustand/middleware'

/**
 * Get item from AsyncStorage
 */
export async function getStorage(key: string): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(key)
  } catch (error) {
    console.error(`Error reading from storage key "${key}":`, error)
    return null
  }
}

/**
 * Set item in AsyncStorage
 */
export async function setStorage(key: string, value: string): Promise<void> {
  try {
    await AsyncStorage.setItem(key, value)
  } catch (error) {
    console.error(`Error writing to storage key "${key}":`, error)
  }
}

/**
 * Remove item from AsyncStorage
 */
export async function removeStorage(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key)
  } catch (error) {
    console.error(`Error removing from storage key "${key}":`, error)
  }
}

/**
 * Zustand persist storage adapter using AsyncStorage
 */
export const zustandAsyncStorage: StateStorage = {
  getItem: async (name: string) => {
    return (await AsyncStorage.getItem(name)) ?? null
  },
  setItem: async (name: string, value: string) => {
    await AsyncStorage.setItem(name, value)
  },
  removeItem: async (name: string) => {
    await AsyncStorage.removeItem(name)
  },
}
