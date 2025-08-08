import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import BottomSheet from '@gorhom/bottom-sheet';
import { theme } from '../theme';
import { vendors } from '../seeds';
import { AvatarCircle } from '../components/AvatarCircle';
import { SearchPill } from '../components/SearchPill';
import { FloatActionColumn } from '../components/FloatActionColumn';
import { QuickViewDock } from '../components/QuickViewDock';
import { VendorEmojiPin } from '../components/VendorEmojiPin';
import { SelfPin } from '../components/SelfPin';
import { BottomSheetTabs } from '../components/BottomSheetTabs';
import { VendorRowCard } from '../components/VendorRowCard';
import { VendorGridCard } from '../components/VendorGridCard';
import { useStore } from '../store';

export const MapScreen: React.FC = () => {
  const [dock, setDock] = useState(false);
  const viewMode = useStore(s => s.viewMode);
  const setViewMode = useStore(s => s.setViewMode);
  const gridMode = useStore(s => s.ui.gridMode);
  const toggleGrid = useStore(s => s.ui.toggleGridMode);
  const sheetRef = useRef<BottomSheet>(null);

  const actionItems = [
    { key: 'barraca', icon: <Text>🏖️</Text> },
    { key: 'checklist', icon: <Text>✅</Text> },
    { key: 'heart', icon: <Text>❤️</Text> },
    { key: 'eye', icon: <Text>👁️</Text>, onPress: () => setDock(d => !d), selected: dock }
  ];

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient colors={[theme.colors.sandBg, theme.colors.sandTint]} style={StyleSheet.absoluteFill} />
      <View style={styles.topRow}>
        <AvatarCircle />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <SearchPill placeholder="Praia do Forte" />
        </View>
      </View>
      <View style={styles.mapArea}>
        <SelfPin />
        {viewMode === 'vendors' && vendors.map(v => (
          <VendorEmojiPin key={v.id} emoji={v.emoji} x={v.x} y={v.y} />
        ))}
      </View>
      <FloatActionColumn items={actionItems} />
      {dock && <QuickViewDock mode={viewMode} onSelect={k => { setViewMode(k as any); setDock(false); }} />}
      <BottomSheet ref={sheetRef} snapPoints={[100, '60%', '92%']} index={0}>
        <View style={styles.sheetContent}>
          <BottomSheetTabs index={0} onIndexChange={() => {}} />
          <TouchableOpacity onPress={toggleGrid} style={styles.gridToggle}>
            <Text>{gridMode === 'list' ? 'Grid' : 'List'}</Text>
          </TouchableOpacity>
          {gridMode === 'list' ? (
            vendors.map(v => <VendorRowCard key={v.id} vendor={v} />)
          ) : (
            <View style={styles.grid}>
              {vendors.map(v => <VendorGridCard key={v.id} vendor={v} />)}
            </View>
          )}
        </View>
      </BottomSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: 'center'
  },
  mapArea: {
    flex: 1
  },
  sheetContent: {
    flex: 1
  },
  gridToggle: {
    position: 'absolute',
    top: 12,
    right: 20
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  }
});
