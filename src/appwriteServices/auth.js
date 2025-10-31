import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteURL)
            .setProject(conf.appwriteProjectID);
        this.account = new Account(this.client);
    }

    // ✅ Create new account
    async createAccount({name, email, password}) {
        try {
            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );

            if (userAccount) {
                // auto login after signup
                return this.loginUser({ email, password });
            } else {
                throw new Error("Account creation failed");
            }
        } catch (error) {
            throw error;
        }
    }

    // ✅ Login user
    async loginUser({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(email, password);
        } catch (error) {
            throw error;
        }
    }

    // ✅ Get current logged in user
    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.warn("No user logged in:", error.message);
            return null;
        }
    }

    // ✅ Logout user
    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (error) {
            throw error;
        }
    }
}

const authService = new AuthService();
export default authService;
