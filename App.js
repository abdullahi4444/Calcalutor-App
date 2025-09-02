import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);

  const handleNumberPress = (number) => {
    // Prevent multiple decimal points
    if (number === '.' && currentValue.includes('.')) return;
    
    if (currentValue === '0' && number !== '.') {
      setCurrentValue(number.toString());
    } else {
      setCurrentValue(currentValue + number.toString());
    }
  };

  const handleOperationPress = (op) => {
    if (currentValue === '0') return;

    setPreviousValue(currentValue);
    setCurrentValue('0');
    setOperation(op);
  };

  const handleEqualsPress = () => {
    if (previousValue === null || operation === null) return;

    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result = 0;

    switch (operation) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '×':
        result = prev * current;
        break;
      case '÷':
        if (current === 0) {
          setCurrentValue('Error');
          return;
        }
        result = prev / current;
        break;
      default:
        return;
    }

    // Format the result to avoid long decimals
    setCurrentValue(result % 1 === 0 ? result.toString() : result.toFixed(5).toString());
    setPreviousValue(null);
    setOperation(null);
  };

  const handleClearPress = () => {
    setCurrentValue('0');
    setPreviousValue(null);
    setOperation(null);
  };

  const handleDeletePress = () => {
    if (currentValue.length === 1 || currentValue === 'Error') {
      setCurrentValue('0');
    } else {
      setCurrentValue(currentValue.slice(0, -1));
    }
  };

  const Button = ({ title, onPress, style, textStyle }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Display */}
      <View style={styles.displayContainer}>
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
          {currentValue}
        </Text>
      </View>

      {/* Keypad */}
      <View style={styles.keypad}>
        {/* First Row */}
        <View style={styles.row}>
          <Button title="C" onPress={handleClearPress} style={styles.functionButton} textStyle={styles.functionButtonText} />
          <Button title="⌫" onPress={handleDeletePress} style={styles.functionButton} textStyle={styles.functionButtonText} />
          <Button title="÷" onPress={() => handleOperationPress('÷')} style={styles.operationButton} />
        </View>

        {/* Second Row */}
        <View style={styles.row}>
          <Button title="7" onPress={() => handleNumberPress(7)} />
          <Button title="8" onPress={() => handleNumberPress(8)} />
          <Button title="9" onPress={() => handleNumberPress(9)} />
          <Button title="×" onPress={() => handleOperationPress('×')} style={styles.operationButton} />
        </View>

        {/* Third Row */}
        <View style={styles.row}>
          <Button title="4" onPress={() => handleNumberPress(4)} />
          <Button title="5" onPress={() => handleNumberPress(5)} />
          <Button title="6" onPress={() => handleNumberPress(6)} />
          <Button title="-" onPress={() => handleOperationPress('-')} style={styles.operationButton} />
        </View>

        {/* Fourth Row */}
        <View style={styles.row}>
          <Button title="1" onPress={() => handleNumberPress(1)} />
          <Button title="2" onPress={() => handleNumberPress(2)} />
          <Button title="3" onPress={() => handleNumberPress(3)} />
          <Button title="+" onPress={() => handleOperationPress('+')} style={styles.operationButton} />
        </View>

        {/* Fifth Row */}
        <View style={styles.row}>
          <Button title="0" onPress={() => handleNumberPress(0)} style={styles.zeroButton} />
          <Button title="." onPress={() => handleNumberPress('.')} />
          <Button title="=" onPress={handleEqualsPress} style={styles.equalsButton} />
        </View>
      </View>
      
      {/* iPhone-style bottom indicator bar */}
      <View style={styles.indicatorBar} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    paddingBottom: 10,
  },
  displayText: {
    color: '#fff',
    fontSize: 72,
    fontWeight: '300',
  },
  keypad: {
    flex: 2,
    padding: 10,
    paddingBottom: 30,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333333',
    borderRadius: 50,
    margin: 5,
    height: 75,
  },
  buttonText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '400',
  },
  functionButton: {
    backgroundColor: '#a5a5a5',
  },
  functionButtonText: {
    color: '#000',
    fontWeight: '500',
  },
  operationButton: {
    backgroundColor: '#ff9f0a',
  },
  zeroButton: {
    flex: 2,
    alignItems: 'flex-start',
    paddingLeft: 28,
  },
  equalsButton: {
    backgroundColor: '#ff9f0a',
  },
  // iPhone-style bottom indicator bar
  indicatorBar: {
    position: 'absolute',
    bottom: 8,
    left: (width - 40) / 2,
    width: 40,
    height: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 3,
  },
});