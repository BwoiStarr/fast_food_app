import { SafeAreaView } from "react-native-safe-area-context";
import {
    FlatList,
    Image,
    Pressable,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Fragment } from "react";
import cn from "clsx";

import CartButton from "@/components/CartButton";
import { images, offers } from "@/constants";
import useAuthStore from "@/store/auth.store";

export default function Index() {
    const { user } = useAuthStore();

    return (
        <SafeAreaView
            className="flex-1 bg-white"
            edges={["top", "left", "right"]}
        >
            <FlatList
                data={offers}
                keyExtractor={(item, index) => `${item.title}-${index}`}
                renderItem={({ item, index }) => {
                    const isEven = index % 2 === 0;

                    return (
                        <View className="mb-4">
                            <Pressable
                                className={cn(
                                    "rounded-2xl overflow-hidden flex-row min-h-[160px]",
                                    isEven ? "flex-row-reverse" : "flex-row"
                                )}
                                style={{ backgroundColor: item.color }}
                                android_ripple={{ color: "#ffffff22" }}
                            >
                                {({ pressed }) => (
                                    <Fragment>
                                        <View className="w-1/2 justify-center items-center p-4">
                                            <Image
                                                source={item.image}
                                                className="w-full h-32"
                                                resizeMode="contain"
                                            />
                                        </View>

                                        <View className="flex-1 justify-center px-5 py-6">
                                            <Text
                                                className="text-2xl font-bold text-white leading-tight"
                                                numberOfLines={3}
                                            >
                                                {item.title}
                                            </Text>

                                            <Image
                                                source={images.arrowRight}
                                                className="size-10 mt-3"
                                                resizeMode="contain"
                                                tintColor="#ffffff"
                                            />
                                        </View>
                                    </Fragment>
                                )}
                            </Pressable>
                        </View>
                    );
                }}
                contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 20 }}
                ListHeaderComponent={() => (
                    <View className="flex-row items-center justify-between w-full my-5">
                        <View className="flex-1 mr-3">
                            <Text className="text-xs font-bold text-orange-500">
                                DELIVER TO
                            </Text>

                            <TouchableOpacity className="flex-row items-center gap-x-1 mt-1">
                                <Text
                                    numberOfLines={1}
                                    className="text-base font-bold text-gray-900"
                                >
                                    Croatia
                                </Text>
                                <Image
                                    source={images.arrowDown}
                                    className="size-3"
                                    resizeMode="contain"
                                />
                            </TouchableOpacity>
                        </View>

                        <CartButton />
                    </View>
                )}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}