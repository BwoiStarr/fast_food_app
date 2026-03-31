import { View, Text, Alert } from 'react-native'
import { Link, router } from "expo-router"
import CustomInput from "@/components/CustomInput"
import CustomButton from "@/components/CustomButton"
import { useState } from "react"
import {signIn} from "@/lib/appwrite";
import * as Sentry from "@sentry/react-native";

const SignIn = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const [form, setForm] = useState({
        email: '',
        password: '',
    })

    // Email validation helper
    const isValidEmail = (email: string) => {
        return /\S+@\S+\.\S+/.test(email)
    }

    const handleSignIn = async () => {
        // Empty fields check
        const { email, password } = form;
        if (!email || !password) {
            Alert.alert("Error", "Please enter both email and password.")
            return
        }

        // Email format check
        if (!isValidEmail(form.email)) {
            Alert.alert("Error", "Please enter a valid email address.")
            return
        }

        // Password length check
        if (form.password.length < 6) {
            Alert.alert("Error", "Password must be at least 6 characters.")
            return
        }

        setIsSubmitting(true)

        try {

            await signIn({email, password});
            // TODO: Replace with real authentication call
            await new Promise(resolve => setTimeout(resolve, 1200))

            Alert.alert("Success", "User successfully signed in.")
            router.replace("../app/(tabs)/index.tsx")

        } catch (error: any) {
            Alert.alert("Sign in failed", error.message || "Something went wrong.")
            Sentry.captureEvent(error);
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <View className="gap-10 bg-white rounded-lg p-5 mt-5">

            <CustomInput
                placeholder="Enter your email"
                value={form.email}
                onChangeText={(text) =>
                    setForm(prev => ({ ...prev, email: text }))
                }
                label="Email"
                keyboardType="email-address"
            />

            <CustomInput
                placeholder="Enter your password"
                value={form.password}
                onChangeText={(text) =>
                    setForm(prev => ({ ...prev, password: text }))
                }
                label="Password"
                secureTextEntry
            />

            <CustomButton
                title="Sign in"
                isLoading={isSubmitting}
                onPress={handleSignIn}
            />

            <View className="flex justify-center mt-5 flex-row gap-2">
                <Text className="base-regular text-gray-100">
                    Don't have an account?
                </Text>

                <Link href="/sign-up" className="base-bold text-primary">
                    Sign Up
                </Link>
            </View>

        </View>
    )
}

export default SignIn
