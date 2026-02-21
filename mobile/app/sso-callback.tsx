import { useEffect } from "react";
import { useRouter } from "expo-router";

export default function SSOCallback() {
  const router = useRouter();

  useEffect(() => {
    // After SSO, redirect to main tabs
    router.replace("/(tabs)");
  }, []);

  return null;
}
