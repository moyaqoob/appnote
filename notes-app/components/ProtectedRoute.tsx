import React, { type ReactNode } from 'react';
import { useRouter } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';


export default function ProtectedLayout(children:ReactNode) {
  const { user, loading } = useAuth(); // get auth state
  const router = useRouter();

  // Show loading while checking auth
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!user) {
    router.replace('/login'); 
    return null;
  }

  return <>{children}</>;
}
