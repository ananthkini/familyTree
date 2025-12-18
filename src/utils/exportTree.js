import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export async function exportFamilyTree(people) {
  try {
    const json = JSON.stringify(people, null, 2);

    const fileUri =
      FileSystem.documentDirectory + 'family-tree.json';

    await FileSystem.writeAsStringAsync(fileUri, json, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    await Sharing.shareAsync(fileUri, {
      mimeType: 'application/json',
      dialogTitle: 'Export Family Tree',
    });
  } catch (e) {
    console.error('Export failed', e);
  }
}
