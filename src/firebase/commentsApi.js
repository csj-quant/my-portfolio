import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
  orderBy
} from "firebase/firestore";
import { db } from "./firebase";

export async function addComment({ logId, message, user }) {
  return await addDoc(collection(db, "comments"), {
    logId,
    message,
    user,
    createdAt: serverTimestamp(),
  });
}

export async function getComments(logId) {
  const q = query(
    collection(db, "comments"),
    where("logId", "==", logId),
    orderBy("createdAt", "asc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}
