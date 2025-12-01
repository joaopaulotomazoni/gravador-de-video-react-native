import {Camera} from 'expo-camera'

export interface CameraViewProps {
  cameraRef: React.RefObject<any>,
  isRecording: boolean,
  onRecord: ()=>void,
  onStopRecording: ()=>void,
}