import {Account, Avatars, Client, Databases, ID, Query} from "react-native-appwrite";
import { CreateUserParams, SignInParams } from "@/type";

export const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
    databaseId: "698ae307000f04ab0321",
    userCollectionId: "user"
};

export const client = new Client();

client
    .setEndpoint("https://fra.cloud.appwrite.io/v1")
    .setProject("6970d3b80006d71f9ef6")
    .setPlatform("com.kaipa.foodapp");

export const account = new Account(client);
export const databases = new Databases(client);
export const avatars = new Avatars(client);

export const createUser = async ({ email, password, name }: CreateUserParams) => {
    try {
        const newAccount = await account.create(
            ID.unique(),
            email,
            password,
            name
        );

        if (!newAccount) throw new Error("Account creation failed");

        await signIn({ email, password });

        const avatarResponse  = avatars.getInitials(name) as any;

        const avatarUrl = typeof avatarResponse === "string"
                ? avatarResponse
                : avatarResponse?.href
                ? avatarResponse.href
                : String(avatarResponse);
        //console.log("Avatar:", avatarUrl);
        //console.log("Type:", typeof avatarUrl);

        return await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            ID.unique(),
            {
                email,
                name,
                accountId: newAccount.$id,
                avatar: avatarUrl,
            }
        );
    } catch (error: any) {
        throw new Error(error?.message || "Failed to create user");
    }
};

export const signIn = async ({ email, password }: SignInParams) => {
    try {
        // 🔥 Force delete ALL sessions (stronger than "current")
        try {
            await account.deleteSessions();
        } catch (err) {
            // ignore if none exists
        }

        return await account.createEmailPasswordSession(email, password);
    } catch (e: any) {
        throw new Error(e?.message || "Login failed");
    }
};

export const getCurrentUser = async () => {
    try {
         const currentAccount = await account.get();
         if(!currentAccount) throw Error;

         const currentUser = await databases.listDocuments(
             appwriteConfig.databaseId,
             appwriteConfig.userCollectionId,
             [Query.equal('accountId', currentAccount.$id)]
        )

        if(!currentUser) throw Error;

        return currentUser.documents[0];

    } catch (e) {
        console.log(e);
        throw new Error(e as string);
    }

};

