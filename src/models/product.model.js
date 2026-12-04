import { db } from "../config/firebase.js";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

const productsCollection = collection(db, "products");

export const getAllProducts = async () => {
  const snapshot = await getDocs(productsCollection);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

export const getProductById = async (id) => {
  const docRef = doc(db, "products", id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
};

export const createProduct = async (productData) => {
  const docRef = await addDoc(productsCollection, productData);
  return {
    id: docRef.id,
    ...productData,
  };
};

export const updateProduct = async (id, productData) => {
  const docRef = doc(db, "products", id);
  await updateDoc(docRef, productData);
  return {
    id,
    ...productData,
  };
};

export const deleteProduct = async (id) => {
  const docRef = doc(db, "products", id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return false;
  await deleteDoc(docRef);
  return true;
};
