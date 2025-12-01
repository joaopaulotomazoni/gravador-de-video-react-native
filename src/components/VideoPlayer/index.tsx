import React from 'react';
import { View, Text, SafeAreaView, Button } from 'react-native';

import { Audio, Video } from 'expo-av';

import {VideoPlayerProps} from './props'
import { styles } from './styles';

export function VideoPlayer({
  video, 
  onShare, 
  onSave, 
  onDiscard
}: VideoPlayerProps) {
  console.log('Chamou video player')
  return (
    <SafeAreaView style={styles.container}>
      <Video
        style={styles.video}
        source={{uri: video.uri}}
        useNativeControls
        isLooping
      />

      <View style={styles.menuButton}>
        <View style={styles.button}>
          <Button title='Share' onPress={onShare}/>
        </View>
        <View style={styles.button}>
          <Button title='Save' onPress={onSave}/>
        </View>
        <View style={styles.button}>
          <Button title='Discard' onPress={onDiscard}/>
        </View>
      </View>
    </SafeAreaView>
  );
}