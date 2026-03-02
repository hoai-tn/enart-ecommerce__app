/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';
import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

const primaryOrange = '#EE4D2D';
const primaryOrangeLight = '#FF6633';
const primaryOrangeDark = '#D73211';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: primaryOrange,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: primaryOrange,
    primary: primaryOrange,
    primaryLight: primaryOrangeLight,
    primaryDark: primaryOrangeDark,
    surface: '#fff',
    surfaceVariant: '#FFF5F2',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: primaryOrangeLight,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: primaryOrangeLight,
    primary: primaryOrange,
    primaryLight: primaryOrangeLight,
    primaryDark: primaryOrangeDark,
    surface: '#1E2022',
    surfaceVariant: '#2A1F1C',
  },
};

export const PaperLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: primaryOrange,
    primaryContainer: '#FFDDD3',
    onPrimaryContainer: primaryOrangeDark,
    secondary: primaryOrangeLight,
    secondaryContainer: '#FFE8E0',
    onSecondaryContainer: '#5C1900',
    surface: '#fff',
    surfaceVariant: '#FFF5F2',
  },
};

export const PaperDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: primaryOrangeLight,
    primaryContainer: '#93000A',
    onPrimaryContainer: '#FFDAD6',
    secondary: primaryOrange,
    secondaryContainer: '#5C1900',
    onSecondaryContainer: '#FFE8E0',
    surface: '#1E2022',
    surfaceVariant: '#2A1F1C',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
