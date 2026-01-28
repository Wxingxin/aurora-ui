// packages/ui/react-native-classname.d.ts
import "react-native"

declare module "react-native" {
  interface ViewProps {
    className?: string
  }

  interface TextProps {
    className?: string
  }
}
