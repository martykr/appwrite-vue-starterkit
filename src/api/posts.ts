import { databases } from './client';
import { ID, Query } from 'appwrite';
import { Permission, Role } from 'appwrite';

const DB_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID; 
const COLL_ID = 'posts';

export const postsApi = {

    // Listing (Read)
    async list() {
        return await databases.listDocuments(DB_ID, COLL_ID, [
            Query.orderDesc('$createdAt')
        ]);
    },

    // Create
    async create(title: string, content: string, userId: string) {
        return await databases.createDocument(DB_ID, COLL_ID, ID.unique(), {
            title,
            content,
            user_id: userId
        },[
            Permission.read(Role.any()),
            Permission.update(Role.user(userId)),
            Permission.delete(Role.user(userId)),
        ]);
    },

    // Delete
    async delete(id: string) {
        return await databases.deleteDocument(DB_ID, COLL_ID, id);
    },

    // Get single document (Read)
    async get(id: string) {
        return await databases.getDocument(DB_ID, COLL_ID, id);
    },

    // Update
    async update(id: string, data: { title: string; content: string }) {
        return await databases.updateDocument(DB_ID, COLL_ID, id, data);
    }
};