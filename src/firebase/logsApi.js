import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp
} from "firebase/firestore";
import { db } from "./firebase";

export async function addLog({ message, tag, date, uid }) {
  return await addDoc(collection(db, "logs"), {
    message,
    tag,
    date,
    uid,
    createdAt: serverTimestamp(),
  });
}

export async function getLogsForDate(date) {
  const q = query(
    collection(db, "logs"),
    where("date", "==", date),
    orderBy("createdAt", "asc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function getLogsForTag(tag) {
  const q = query(
    collection(db, "logs"),
    where("tag", "==", tag),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}
