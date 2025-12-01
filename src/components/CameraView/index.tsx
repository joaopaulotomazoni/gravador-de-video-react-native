import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CameraView as ExpoCameraView, useCameraPermissions } from 'expo-camera';

import { CameraViewProps } from './props';
import { styles } from './styles';

export function CameraView({
  cameraRef, 
  isRecording, 
  onRecord, 
  onStopRecording
}: CameraViewProps) {
  return (
    <ExpoCameraView 
      style={styles.container} 
      ref={cameraRef}
      mode="video"
      facing="back"
    >
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={isRecording ? onStopRecording : onRecord}
          style={styles.buttonRecord}
        >
          <Text style={styles.buttonText}>
            {isRecording ? 'Parar' : 'Gravar'}
          </Text>
        </TouchableOpacity>
      </View> 
    </ExpoCameraView>
  );
}