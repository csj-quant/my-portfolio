import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

export async function addLike(logId, user) {
  return addDoc(collection(db, "likes"), {
    logId,
    user,
    createdAt: Date.now()
  });
}

export async function getLikes(logId) {
  const q = query(
    collection(db, "likes"),
    where("logId", "==", logId)
  );
  const snap = await getDocs(q);
  return snap.docs.length;
}
