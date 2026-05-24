import { CameraCapturedPicture, CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { Directory, File, Paths } from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  Image,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type CameraFacing = 'front' | 'back';

type SampleMetadata = {
  id: string;
  createdAt: string;
  platform: typeof Platform.OS;
  cameraFacing: CameraFacing;
  imageUri: string;
  metadataUri: string;
  width?: number;
  height?: number;
  exif?: CameraCapturedPicture['exif'];
  condition: string;
  notes: string;
};

const datasetDirectory = new Directory(Paths.document, 'dataset');

function buildSampleId(createdAt: string) {
  return `sample_${createdAt.replace(/[:.]/g, '-')}`;
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

export default function App() {
  const cameraRef = useRef<CameraView>(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] = MediaLibrary.usePermissions({
    writeOnly: true,
    granularPermissions: ['photo'],
  });
  const [facing, setFacing] = useState<CameraType>('back');
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [condition, setCondition] = useState('');
  const [notes, setNotes] = useState('');
  const [lastSample, setLastSample] = useState<SampleMetadata | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const currentFacing = facing === 'front' ? 'front' : 'back';

  async function ensureDatasetDirectory() {
    datasetDirectory.create({ intermediates: true, idempotent: true });
  }

  async function captureSample() {
    if (!cameraRef.current || !isCameraReady || isCapturing) {
      setErrorMessage('Camera non pronta. Attendi la preview prima dello scatto.');
      return;
    }

    setIsCapturing(true);
    setErrorMessage('');
    setStatusMessage('Scatto in corso...');

    try {
      await ensureDatasetDirectory();

      const photo = await cameraRef.current.takePictureAsync({
        quality: 1,
        exif: true,
        imageType: 'jpg',
      });

      const createdAt = new Date().toISOString();
      const id = buildSampleId(createdAt);
      const imageFile = new File(datasetDirectory, `${id}.jpg`);
      const metadataFile = new File(datasetDirectory, `${id}.json`);

      await new File(photo.uri).copy(imageFile);

      const metadata: SampleMetadata = {
        id,
        createdAt,
        platform: Platform.OS,
        cameraFacing: currentFacing,
        imageUri: imageFile.uri,
        metadataUri: metadataFile.uri,
        width: photo.width,
        height: photo.height,
        exif: photo.exif ?? {},
        condition: condition.trim(),
        notes: notes.trim(),
      };

      metadataFile.create({ overwrite: true });
      metadataFile.write(JSON.stringify(metadata, null, 2));

      setLastSample(metadata);
      setStatusMessage(`Sample salvato: ${id}`);
    } catch (error) {
      setStatusMessage('');
      setErrorMessage(`Errore durante scatto o salvataggio: ${getErrorMessage(error)}`);
    } finally {
      setIsCapturing(false);
    }
  }

  async function shareFile(uri: string | undefined, label: string) {
    if (!uri) {
      setErrorMessage(`Nessun ${label} da condividere.`);
      return;
    }

    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        setErrorMessage('Share/export non disponibile su questo dispositivo.');
        return;
      }

      setErrorMessage('');
      await Sharing.shareAsync(uri);
    } catch (error) {
      setErrorMessage(`Errore share ${label}: ${getErrorMessage(error)}`);
    }
  }

  async function saveLastImageToGallery() {
    if (!lastSample) {
      setErrorMessage('Nessun sample da salvare in galleria.');
      return;
    }

    try {
      let permission = mediaPermission;
      if (!permission?.granted) {
        permission = await requestMediaPermission();
      }

      if (!permission.granted) {
        setErrorMessage('Permesso galleria negato.');
        return;
      }

      await MediaLibrary.saveToLibraryAsync(lastSample.imageUri);
      setErrorMessage('');
      setStatusMessage('JPG salvato in galleria.');
    } catch (error) {
      setErrorMessage(`Errore salvataggio galleria: ${getErrorMessage(error)}`);
    }
  }

  if (!cameraPermission) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator />
        <Text style={styles.mutedText}>Caricamento permessi camera...</Text>
        <StatusBar style="dark" />
      </SafeAreaView>
    );
  }

  if (!cameraPermission.granted) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.title}>Mobile Capture Probe</Text>
        <Text style={styles.bodyText}>
          Serve il permesso camera per mostrare la preview e acquisire sample JPG.
        </Text>
        <Button title="Richiedi permesso camera" onPress={requestCameraPermission} />
        <StatusBar style="dark" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Mobile Capture Probe</Text>

        <View style={styles.cameraFrame}>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing={facing}
            mode="picture"
            onCameraReady={() => {
              setIsCameraReady(true);
              setStatusMessage('Camera pronta.');
            }}
            onMountError={(event) => {
              setIsCameraReady(false);
              setErrorMessage(`Errore camera: ${event.message}`);
            }}
          />
        </View>

        <View style={styles.controlsRow}>
          <Pressable
            style={styles.secondaryButton}
            onPress={() => {
              setIsCameraReady(false);
              setFacing((current) => (current === 'back' ? 'front' : 'back'));
            }}
          >
            <Text style={styles.secondaryButtonText}>
              Camera: {currentFacing === 'back' ? 'back' : 'front'}
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.captureButton,
              (!isCameraReady || isCapturing) && styles.disabledButton,
            ]}
            onPress={captureSample}
            disabled={!isCameraReady || isCapturing}
          >
            <Text style={styles.captureButtonText}>{isCapturing ? 'Salvataggio...' : 'Scatta'}</Text>
          </Pressable>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.label}>Condition</Text>
          <TextInput
            value={condition}
            onChangeText={setCondition}
            placeholder="daylight, indoor led, low light, motion..."
            autoCapitalize="none"
            style={styles.input}
          />

          <Text style={styles.label}>Notes</Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Annotazioni libere sul sample"
            multiline
            style={[styles.input, styles.notesInput]}
          />
        </View>

        {!!statusMessage && <Text style={styles.statusText}>{statusMessage}</Text>}
        {!!errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}

        <View style={styles.sampleSection}>
          <Text style={styles.sectionTitle}>Ultimo sample</Text>
          {lastSample ? (
            <View>
              <Image source={{ uri: lastSample.imageUri }} style={styles.previewImage} />
              <Text style={styles.sampleText}>ID: {lastSample.id}</Text>
              <Text style={styles.pathText}>JPG: {lastSample.imageUri}</Text>
              <Text style={styles.pathText}>JSON: {lastSample.metadataUri}</Text>

              <View style={styles.shareRow}>
                <Pressable
                  style={styles.secondaryButton}
                  onPress={() => shareFile(lastSample.imageUri, 'JPG')}
                >
                  <Text style={styles.secondaryButtonText}>Share JPG</Text>
                </Pressable>
                <Pressable
                  style={styles.secondaryButton}
                  onPress={() => shareFile(lastSample.metadataUri, 'JSON')}
                >
                  <Text style={styles.secondaryButtonText}>Share JSON</Text>
                </Pressable>
              </View>

              <Pressable style={styles.galleryButton} onPress={saveLastImageToGallery}>
                <Text style={styles.galleryButtonText}>Salva JPG in galleria</Text>
              </Pressable>
            </View>
          ) : (
            <Text style={styles.mutedText}>Nessun sample acquisito.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#101214',
  },
  content: {
    gap: 16,
    padding: 16,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
    backgroundColor: '#f7f7f7',
  },
  title: {
    color: '#f7f7f7',
    fontSize: 24,
    fontWeight: '700',
  },
  bodyText: {
    color: '#222',
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  cameraFrame: {
    aspectRatio: 3 / 4,
    overflow: 'hidden',
    borderRadius: 8,
    backgroundColor: '#222',
  },
  camera: {
    flex: 1,
  },
  controlsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  captureButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#ffffff',
    paddingVertical: 14,
  },
  captureButtonText: {
    color: '#101214',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#d8d8d8',
    borderRadius: 8,
    paddingVertical: 12,
  },
  secondaryButtonText: {
    color: '#f7f7f7',
    fontSize: 14,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.45,
  },
  formSection: {
    gap: 8,
  },
  label: {
    color: '#f7f7f7',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#d8d8d8',
    borderRadius: 8,
    backgroundColor: '#ffffff',
    color: '#101214',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  notesInput: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  statusText: {
    color: '#b7f7c1',
    fontSize: 14,
  },
  errorText: {
    color: '#ffb4a8',
    fontSize: 14,
  },
  sampleSection: {
    gap: 12,
    paddingTop: 8,
  },
  sectionTitle: {
    color: '#f7f7f7',
    fontSize: 18,
    fontWeight: '700',
  },
  previewImage: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: 8,
    backgroundColor: '#222',
  },
  sampleText: {
    marginTop: 12,
    color: '#f7f7f7',
    fontSize: 14,
    fontWeight: '700',
  },
  pathText: {
    marginTop: 6,
    color: '#c7c7c7',
    fontSize: 12,
  },
  shareRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  galleryButton: {
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#2f6f73',
    marginTop: 12,
    paddingVertical: 12,
  },
  galleryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  mutedText: {
    color: '#b8b8b8',
    fontSize: 14,
  },
});
