import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native'
import React, { useCallback, useRef } from 'react'
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context'

import NavDecider from './NavDecider'

const RegisterAsyncComponents = (): React.JSX.Element => {
  const navigationRef = useRef<NavigationContainerRef<any>>(null)

  const onReadyCallback = useCallback(() => {
    // no-op
  }, [])

  const onStateChangeCallback = useCallback(async () => {
    // no-op
  }, [])

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <NavigationContainer
        ref={navigationRef}
        onReady={onReadyCallback}
        onStateChange={onStateChangeCallback}
        navigationInChildEnabled
      >
        <NavDecider />
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

const MainComponent = RegisterAsyncComponents
export default MainComponent
