import { defineStore } from 'pinia';
import { account } from '@/api/client';
import { ID, type Models } from 'appwrite';

// Define the state type (for TypeScript)
interface AuthState {
    user: Models.User<Models.Preferences> | null;
    loading: boolean;
}

export const useAuthStore = defineStore('auth', {
    state: (): AuthState => ({
        user: null,
        loading: true, // We start with true because we need to check the session on startup
    }),

    getters: {
        isLoggedIn: (state) => !!state.user,
    },

    actions: {
        // Check if the user has an active session (e.g., after page refresh)
        async init() {
            try {
                this.user = await account.get();
            } catch (error) {
                this.user = null;
            } finally {
                this.loading = false;
            }
        },

        // Create a new user account
        async register(email: string, pass: string, name: string) {
            // ID.unique() generates a unique key in Appwrite
            await account.create(ID.unique(), email, pass, name);
        },

        // Complete email verification from the redirect link
        async confirmEmail(userId: string, secret: string) {
            // This exchanges the userId+secret from the verification link
            // for a completed verification on the Appwrite server.
            await account.updateVerification(userId, secret);
            // If a session exists, refresh the user object; otherwise leave it null.
            try {
                this.user = await account.get();
            } catch (error) {
                // not logged in — nothing to do
            }
        },

        // Resend verification email to the provided address
        async sendVerificationEmail() {
            await account.createVerification(`${window.location.origin}/verify`);
        },

        async login(email: string, pass: string) {
            await account.createEmailPasswordSession(email, pass);
            this.user = await account.get();
        },

        async logout() {
            await account.deleteSession('current');
            this.user = null;
        },

        async update(newName: string) {
            // Reactivity: all components will immediately see the new name!
            this.user = await account.updateName(newName); 
        },

        async updatePassword(oldPassword: string, newPassword: string) {
            this.user = await account.updatePassword(newPassword, oldPassword);
        },

        async updateEmail(newEmail: string, password: string) {
            this.user = await account.updateEmail(newEmail, password);
        },

        // Send a password recovery email. Appwrite will redirect the user
        // to the provided URL with `userId` and `secret` query params.
        async requestPasswordReset(email: string) {
            await account.createRecovery(email, `${window.location.origin}/reset-password/confirm`);
        },

        // Confirm password recovery using the `userId` and `secret` from the
        // recovery URL and set the new password.
        async confirmPasswordReset(userId: string, secret: string, password: string) {
            await account.updateRecovery(userId, secret, password);
        },
    }
});