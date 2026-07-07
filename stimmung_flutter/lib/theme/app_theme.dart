import 'package:flutter/material.dart';

/// AppTheme definition matching Stimmung's premium visual system.
class AppTheme {
  // Brand Colors
  static const Color background = Color(0xFF0A0A0A);
  static const Color surface = Color(0xFF121212);
  static const Color cardBg = Color(0xFF1E1E1E);
  
  static const Color primaryTeal = Color(0xFF75FBD9); // Custom teal theme
  static const Color primaryCyan = Color(0xFF00F2FE); // Custom neon cyan accent
  static const Color coralOrange = Color(0xFFFF4500); // Volatile orange/coral accent
  static const Color amberGold = Color(0xFFFFB300);   // Amber accent for HT and highlights
  
  static const Color textMain = Colors.white;
  static const Color textMuted = Color(0xFF9E9E9E);
  static const Color border = Color(0xFF2C2C2C);

  // Gradients matching Next.js design
  static const LinearGradient featuredHeroGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [
      Color(0x2600F2FE), // Cyan /15
      Color(0xFF000000),
      Color(0x26FF4500), // Orange /15
    ],
  );

  static const LinearGradient tealGradient = LinearGradient(
    begin: Alignment.centerLeft,
    end: Alignment.centerRight,
    colors: [
      Color(0x3375FBD9),
      Color(0xFF000000),
    ],
  );

  static const LinearGradient coralGradient = LinearGradient(
    begin: Alignment.centerLeft,
    end: Alignment.centerRight,
    colors: [
      Color(0x33FF4500),
      Color(0xFF000000),
    ],
  );

  static ThemeData get darkTheme {
    return ThemeData(
      brightness: Brightness.dark,
      scaffoldBackgroundColor: background,
      primaryColor: primaryTeal,
      colorScheme: const ColorScheme.dark(
        background: background,
        surface: surface,
        primary: primaryTeal,
        secondary: primaryCyan,
        error: coralOrange,
      ),
      dividerTheme: const DividerThemeData(
        color: border,
        space: 1,
      ),
      textTheme: const TextTheme(
        displayLarge: TextStyle(fontSize: 32, fontWeight: FontWeight.black, color: textMain, letterSpacing: -0.5),
        headlineLarge: TextStyle(fontSize: 24, fontWeight: FontWeight.black, color: textMain, letterSpacing: -0.5),
        titleLarge: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: textMain),
        titleMedium: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: textMain),
        bodyLarge: TextStyle(fontSize: 14, color: textMain, fontWeight: FontWeight.w500),
        bodyMedium: TextStyle(fontSize: 12, color: textMuted, fontWeight: FontWeight.w500),
        labelSmall: TextStyle(fontSize: 9, fontWeight: FontWeight.black, color: textMuted, letterSpacing: 1.5),
      ),
    );
  }
}
