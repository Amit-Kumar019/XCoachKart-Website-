import mongoose from "mongoose";
import dbConnect from "./mongodb";
import User, { IUser } from "./models/User";
import crypto from "crypto";

export interface UserType {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  passwordHash: string;
  createdAt: string;
}

// Map Mongoose Document to standard plain user object structure
function mapUserDoc(doc: IUser): UserType {
  return {
    id: (doc._id as mongoose.Types.ObjectId | string).toString(),
    fullName: doc.fullName,
    email: doc.email,
    phoneNumber: doc.phoneNumber,
    passwordHash: doc.passwordHash,
    createdAt: doc.createdAt.toISOString(),
  };
}

// Password hashing and verification
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, originalHash] = storedHash.split(":");
  if (!salt || !originalHash) return false;
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
  return hash === originalHash;
}

// MongoDB Operations (Asynchronous)
export async function getUserByEmail(email: string): Promise<UserType | undefined> {
  await dbConnect();
  const doc = await User.findOne({ email: email.toLowerCase() });
  if (!doc) return undefined;
  return mapUserDoc(doc);
}

export async function createUser(
  userData: Omit<UserType, "id" | "passwordHash" | "createdAt">,
  passwordHash: string
): Promise<UserType> {
  await dbConnect();
  const doc = await User.create({
    fullName: userData.fullName,
    email: userData.email.toLowerCase(),
    phoneNumber: userData.phoneNumber,
    passwordHash,
  });
  return mapUserDoc(doc);
}
