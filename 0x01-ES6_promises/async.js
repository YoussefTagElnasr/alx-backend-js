import { uploadPhoto, createUser } from './utils.js';

export default async function asyncUploadUser() {
  try {
    const user = await createUser();
    const photo = await uploadPhoto();

    return {
      photo,
      user,
    };
  } catch {
    return {
      photo: null,
      user: null,
    };
  }
}
