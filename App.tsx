import { useEffect, useState, useRef } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Camera, CameraRecordingOptions } from "expo-camera";
import { shareAsync } from "expo-sharing";
import * as MediaLibrary from "expo-media-library";

import {VideoPlayer} from "./src/components/VideoPlayer";
import {CameraView} from "./src/components/CameraView";

export default function App() {
  const cameraRef = useRef<any>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [video, setVideo] = useState<any>();

  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [hasMicrophonePermission, setHasMicrophonePermission] = useState(false);
  const [hasMediaLibraryPermission, setHasMediaLibraryPermission] =
    useState(false);

useEffect(() => {
  async function permissions() {
    try {
      const cameraPermission = await Camera.requestCameraPermissionsAsync();
      console.log(`Camera: ${cameraPermission.status}`);
      
      const microphonePermission = await Camera.requestMicrophonePermissionsAsync();
      console.log(`Microfone: ${microphonePermission.status}`);
      
      const mediaLibraryPermission = await MediaLibrary.requestPermissionsAsync(true);
      console.log(`Media Library: ${mediaLibraryPermission.status}`);

      setHasCameraPermission(cameraPermission.status === "granted");
      setHasMicrophonePermission(microphonePermission.status === "granted");
      setHasMediaLibraryPermission(mediaLibraryPermission.status === "granted");
    } catch (err) {
      console.log(`Erro: ${err}`);
    }
  }
  permissions();
}, []);

  if (hasCameraPermission === false || hasMicrophonePermission === false) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Text>Não tem permissão de camera ou audio</Text>
      </View>
    )
  }

  if (hasMediaLibraryPermission === false) {
    return(
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Text>Não tem acesso a bibliotecas</Text>
      </View>
    )
  }

  const recordVideo = () => {
    setIsRecording(true);

    const options: CameraRecordingOptions = {
      maxDuration: 60,
    };

    if (cameraRef && cameraRef.current) {
      cameraRef.current.recordAsync(options).then((recordedVideo: any) => {
        setVideo(recordedVideo);
        setIsRecording(false);
      });
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (cameraRef && cameraRef.current) {
      cameraRef.current.stopRecording();
    }
  };

  if (video) {
    const saveVideo = () => {
      MediaLibrary.saveToLibraryAsync(video.uri).then(() => {
        setVideo(undefined);
      });
    };

    const shareVideo = () => {
      shareAsync(video.uri).then(() => {
        setVideo(undefined);
      });
    };

    const discardVideo = () => {
      setVideo(undefined);
    };

    return (
      <VideoPlayer
        video={video}
        onShare={shareVideo}
        onSave={saveVideo}
        onDiscard={discardVideo}
      />
    );
  }

  return (
    <CameraView
      cameraRef={cameraRef}
      isRecording={isRecording}
      onRecord={recordVideo}
      onStopRecording={stopRecording}
    />
  );
}