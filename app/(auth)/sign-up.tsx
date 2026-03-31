import { View, Text, Alert } from 'react-native'
import { Link, router } from "expo-router"
import CustomInput from "@/components/CustomInput"
import CustomButton from "@/components/CustomButton"
import { useState } from "react"
import {createUser} from "@/lib/appwrite";

const SignUp = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
    })

    // Email validation helper
    const isValidEmail = (email: string) => {
        return /\S+@\S+\.\S+/.test(email)
    }

    const handleSignUp = async () => {
         const { name, email, password } = form;


        // Empty fields check
        if (!name || !email || !password) {
            Alert.alert("Error", "Please enter both email and password.")
            return
        }

        // Email format check
        if (!isValidEmail(email)) {
            Alert.alert("Error", "Please enter a valid email address.")
            return
        }

        // Password length check
        if (password.length < 8) {
            Alert.alert("Error", "Password must be at least 8 characters.")
            return
        }

        setIsSubmitting(true)

        try {
            // Call Appwrite Sign Up Function
               await createUser({email, password, name});

            // TODO: Replace with real authentication call
            await new Promise(resolve => setTimeout(resolve, 1200))

            router.replace("/")

        } catch (error: any) {
            Alert.alert("Sign up failed", error.message || "Something went wrong.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <View className="gap-10 bg-white rounded-lg p-5 mt-5">

            <CustomInput
                placeholder="Enter your full name"
                value={form.name}
                onChangeText={(text) =>
                    setForm(prev => ({ ...prev, name: text }))}
                label="Full name"
                keyboardType="email-address"
            />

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
                onChangeText={(text) => setForm(prev => ({ ...prev, password: text }))
                }
                label="Password"
            />

            <CustomButton
                title="Sign Up"
                isLoading={isSubmitting}
                onPress={handleSignUp}
            />

            <View className="flex justify-center mt-5 flex-row gap-2">
                <Text className="base-regular text-gray-100">
                    Already have an account?
                </Text>

                <Link href="/sign-in" className="base-bold text-primary">
                    Sign In
                </Link>
            </View>

        </View>
    )
}

export default SignUp
