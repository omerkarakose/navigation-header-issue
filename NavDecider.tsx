import React, {  } from 'react'
import { View } from 'react-native'

import { ModalNavigation } from './Modal.navigation'

export default (): React.JSX.Element => {
  return (
    // eslint-disable-next-line react-native/no-inline-styles
    <View style={{ flex: 1 }}>
      <ModalNavigation />
    </View>
  )
}
