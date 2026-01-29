import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebase";

export type EventItem = {
  id: string;
  title: string;
  city: string;
  dateLabel: string;
  distanceLabel?: string;
  tags?: string[];
  isFree?: boolean;

  // antes: imageUrl?: string;
  imageUrls?: string[]; // novo (0..5)
};

export async function getPublishedEvents() {
  const q = query(collection(db, "events"), where("status", "==", "published"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}
