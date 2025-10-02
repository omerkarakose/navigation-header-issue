/**
 * @format
 */

import { AppRegistry } from 'react-native';
import { name as appName } from './app.json';
import { enableScreens } from 'react-native-screens';
import RegisterAsyncComponents from './RegisterAsyncComponents';

enableScreens()

AppRegistry.registerComponent(appName, () => RegisterAsyncComponents);
