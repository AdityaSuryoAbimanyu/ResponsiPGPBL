import { onValue, push, ref, remove, set } from "firebase/database";
import { database } from "../config/firebase";

export const saveSpotForUser = async (userId: string, spot: any) => {
  const newRef = push(ref(database, `saved/${userId}`));

  const { id, ...rest } = spot;

  await set(newRef, {
    ...rest,
    spotId: id, 
    savedAt: Date.now(),
  });

  return newRef.key;
};

export const listenSavedForUser = (userId: string, callback: (arr: any[]) => void) => {
  const r = ref(database, `saved/${userId}`);

  return onValue(r, (snapshot) => {
    const val = snapshot.val() || {};
    const arr = Object.entries(val).map(([key, value]: any) => ({
      id: key,
      ...value,
    }));
    callback(arr);
  });
};

export const deleteSaved = async (userId: string, id: string) => {
  return remove(ref(database, `saved/${userId}/${id}`));
};
