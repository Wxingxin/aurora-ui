// packages/ui/button.tsx
import { Pressable, Text } from "react-native"
import { cn } from "../utils/cn"

type ButtonProps = {
  children: React.ReactNode
}

export function Button({ children }: ButtonProps) {
  return (
    <Pressable className={cn("px-4 py-2 rounded-md bg-black")}>
      <Text className="text-white">{children}</Text>
    </Pressable>
  )
}
