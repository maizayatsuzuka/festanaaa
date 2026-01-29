import { storage } from "./firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";

export async function uploadEventImages(eventId: string, files: File[]) {
  const limited = files.slice(0, 5);

  const urls: string[] = [];
  for (let i = 0; i < limited.length; i++) {
    const file = limited[i];
    const path = `events/${eventId}/img_${i}_${Date.now()}_${file.name}`;
    const r = ref(storage, path);
    await uploadBytes(r, file);
    urls.push(await getDownloadURL(r));
  }

  return urls;
}
