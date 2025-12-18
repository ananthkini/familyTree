import { Animated, PanResponder } from 'react-native';
import { useRef } from 'react';

export default function PanView({ children, scale = 1 }) {
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  const lastOffset = useRef({ x: 0, y: 0 }).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 5 || Math.abs(g.dy) > 5,

      onPanResponderGrant: () => {
        translateX.setOffset(lastOffset.x);
        translateY.setOffset(lastOffset.y);
        translateX.setValue(0);
        translateY.setValue(0);
      },

      onPanResponderMove: (_, g) => {
        translateX.setValue(g.dx);
        translateY.setValue(g.dy);
      },

      onPanResponderRelease: () => {
        lastOffset.x += translateX.__getValue();
        lastOffset.y += translateY.__getValue();
        translateX.flattenOffset();
        translateY.flattenOffset();
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={{
        flex: 1,
        transform: [
          { translateX },
          { translateY },
          { scale },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}
