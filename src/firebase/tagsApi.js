import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export async function addTag(tag) {
  return await addDoc(collection(db, "tags"), { tag });
}

export async function getTags() {
  const snap = await getDocs(collection(db, "tags"));
  return snap.docs.map(doc => doc.data().tag);
}
