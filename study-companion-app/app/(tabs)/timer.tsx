import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, useWindowDimensions, ScrollView } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

const TimerScreen = () => {
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const styles = getStyles(colors, isLandscape);

  const [mode, setMode] = useState('Pomodoro');
  const [time, setTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [pomodoroDuration, setPomodoroDuration] = useState(25);
  const [shortBreakDuration, setShortBreakDuration] = useState(5);
  const [longBreakDuration, setLongBreakDuration] = useState(15);

  useEffect(() => {
    let interval = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime(time => time - 1);
      }, 1000);
    } else if (isActive && time === 0) {
      handleTimerEnd();
    }
    return () => clearInterval(interval);
  }, [isActive, time]);

  const handleTimerEnd = () => {
    setIsActive(false);
    if (mode === 'Pomodoro') {
      setMode('Short Break');
      setTime(shortBreakDuration * 60);
    } else {
      setMode('Pomodoro');
      setTime(pomodoroDuration * 60);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    selectMode(mode, true);
  };

  const selectMode = (newMode, isReset = false) => {
    if (!isReset) setMode(newMode);
    setIsActive(false);
    switch (newMode) {
      case 'Pomodoro': setTime(pomodoroDuration * 60); break;
      case 'Short Break': setTime(shortBreakDuration * 60); break;
      case 'Long Break': setTime(longBreakDuration * 60); break;
      default: setTime(25 * 60);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes < 10 ? '0' : ''}${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const timerSize = isLandscape ? height * 0.5 : width * 0.6;
  const timerFontSize = timerSize / 4;

  const dynamicStyles = {
    timerContainer: { width: timerSize, height: timerSize, borderRadius: timerSize / 2 },
    timerText: { fontSize: timerFontSize },
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.mainContainer}>
        <View style={styles.leftPanel}>
          <View style={styles.modeContainer}>
            <TouchableOpacity style={[styles.modeButton, mode === 'Pomodoro' && styles.activeMode]} onPress={() => selectMode('Pomodoro')}>
              <Text style={styles.modeText}>Pomodoro</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modeButton, mode === 'Short Break' && styles.activeMode]} onPress={() => selectMode('Short Break')}>
              <Text style={styles.modeText}>Short Break</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modeButton, mode === 'Long Break' && styles.activeMode]} onPress={() => selectMode('Long Break')}>
              <Text style={styles.modeText}>Long Break</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.timerContainer, dynamicStyles.timerContainer]}>
            <Text style={[styles.timerText, dynamicStyles.timerText]}>{formatTime(time)}</Text>
          </View>
          <View style={styles.controlsContainer}>
            <TouchableOpacity style={styles.controlButton} onPress={toggleTimer}>
              <Text style={styles.controlButtonText}>{isActive ? 'Pause' : 'Start'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlButton} onPress={resetTimer}>
              <Text style={styles.controlButtonText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.rightPanel}>
          <View style={styles.settingsContainer}>
            <Text style={styles.settingsTitle}>Durations (min)</Text>
            <View style={styles.inputRow}><Text style={styles.inputLabel}>Pomodoro:</Text><TextInput style={styles.input} keyboardType="numeric" value={String(pomodoroDuration)} onChangeText={(text) => setPomodoroDuration(Number(text))} /></View>
            <View style={styles.inputRow}><Text style={styles.inputLabel}>Short Break:</Text><TextInput style={styles.input} keyboardType="numeric" value={String(shortBreakDuration)} onChangeText={(text) => setShortBreakDuration(Number(text))} /></View>
            <View style={styles.inputRow}><Text style={styles.inputLabel}>Long Break:</Text><TextInput style={styles.input} keyboardType="numeric" value={String(longBreakDuration)} onChangeText={(text) => setLongBreakDuration(Number(text))} /></View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const getStyles = (colors, isLandscape) => StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: colors.background, justifyContent: 'center' },
  mainContainer: { flexDirection: isLandscape ? 'row' : 'column', alignItems: isLandscape ? 'center' : 'stretch' },
  leftPanel: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  rightPanel: { flex: 1, justifyContent: 'center', padding: 20 },
  modeContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20, flexWrap: 'wrap' },
  modeButton: { paddingVertical: 10, paddingHorizontal: 15, borderRadius: 20, backgroundColor: colors.card, margin: 5 },
  activeMode: { backgroundColor: colors.primary },
  modeText: { color: colors.text, fontWeight: 'bold' },
  timerContainer: { borderWidth: 5, borderColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  timerText: { fontWeight: 'bold', color: colors.text },
  controlsContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 },
  controlButton: { paddingVertical: 15, paddingHorizontal: 30, borderRadius: 10, backgroundColor: colors.primary, marginHorizontal: 10 },
  controlButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  settingsContainer: { width: '100%', padding: 15, backgroundColor: colors.card, borderRadius: 10 },
  settingsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, textAlign: 'center', color: colors.text },
  inputRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  inputLabel: { flex: 1, fontSize: 16, color: colors.text },
  input: { flex: 1, height: 40, borderColor: colors.border, borderWidth: 1, borderRadius: 5, paddingHorizontal: 10, textAlign: 'center', color: colors.text },
});

export default TimerScreen;
