import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export const getAllRequests = async () => {
  const snap = await getDocs(collection(db, "requests"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const markRequestCompleted = async (id: string) => {
  await updateDoc(doc(db, "requests", id), {
    status: "COMPLETED"
  });
};
