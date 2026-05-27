import { Box, Text } from '@chakra-ui/react'
import { Counter } from './Counter'

export function App() {
  return (
    <Box
      minH="100vh"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      bg="#1A1B22"
      position="relative"
      overflow="hidden"
    >
      {/* Subtle grid background */}
      <Box
        position="absolute"
        inset={0}
        opacity={0.035}
        backgroundImage="linear-gradient(#74C898 1px, transparent 1px), linear-gradient(90deg, #74C898 1px, transparent 1px)"
        backgroundSize="40px 40px"
        pointerEvents="none"
      />

      <Text
        fontFamily="'DM Sans', sans-serif"
        fontSize="xs"
        fontWeight="600"
        letterSpacing="0.12em"
        textTransform="uppercase"
        color="whiteAlpha.400"
        mb={6}
      >
        Yendou Counter
      </Text>

      <Counter />
    </Box>
  )
}