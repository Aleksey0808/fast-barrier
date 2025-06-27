import React from 'react';
import { Modal, Text, View, Image, StyleSheet, Dimensions, TouchableWithoutFeedback, TouchableOpacity } from 'react-native';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider'; 

const { width, height } = Dimensions.get('window');

const BonusModal = ({ navigation, isVisible, onClose }) => {
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose} 
    >
        <View style={styles.overlay}>
          <View style={styles.board}>
            <TouchableOpacity style={styles.header} onPress={() => {
              onClose();
              isSoundOn && playClickSound();
            }}>
              <Image source={require('../../assets/modal/bonusHeader.png')} />
            </TouchableOpacity>
            <View style={styles.wrapper}>
              <Image style={styles.bonusImage} source={require('../../assets/modal/bonusImage.png')} />
              <Image style={styles.bonusCoin} source={require('../../assets/modal/bonusCoin.png')} />
            </View>
          </View>
        </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  board: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 240,
    width: 280,
    backgroundColor: '#fff',
    borderRadius: 26,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  header: {
    position: 'absolute',
    top: 10,
  },
  wrapper: {
    marginTop: 40,
    gap: 20,
  },
  bonusImage: {

  },
  bonusCoin: {

  }
});

export default BonusModal;