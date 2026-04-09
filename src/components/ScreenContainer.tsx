import React from 'react';
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { theme } from '../constants/theme';

type ScreenContainerProps = {
  children: React.ReactNode;
  scroll?: boolean;
  contentStyle?: ViewStyle;
};

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  scroll,
  contentStyle,
}) => (
  <View style={styles.safeArea}>
    <View style={styles.background}>
      <View style={styles.shapeOne} />
      <View style={styles.shapeTwo} />
    </View>
    {scroll ? (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, contentStyle]}
      >
        {children}
      </ScrollView>
    ) : (
      <View style={[styles.content, contentStyle]}>{children}</View>
    )}
  </View>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  shapeOne: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: theme.colors.primarySoft,
    opacity: 0.6,
  },
  shapeTwo: {
    position: 'absolute',
    bottom: -90,
    left: -70,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: theme.colors.surfaceMuted,
    opacity: 0.7,
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing.lg,
  },
});
