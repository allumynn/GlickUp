import React, { useState } from 'react';
import CartoonBody from './CartoonBody';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';

export interface ZoneData {
  id: string;
  name: string;
  officialName: string;
  viewSide: 'frente' | 'costas';
  speed: string;
  speedLevel: 'muito_rapida' | 'rapida' | 'media' | 'lenta';
  color: string;
  tagColor: string;
  bgRgba: string;
  explanation: string;
}

export const MS_APPLICATION_ZONES: ZoneData[] = [
  {
    id: 'abdomen',
    name: 'Abdômen',
    officialName: 'Região abdominal',
    viewSide: 'frente',
    speed: 'Muito rápida',
    speedLevel: 'muito_rapida',
    color: '#EF4444',
    tagColor: '#F87171',
    bgRgba: 'rgba(239, 68, 68, 0.16)',
    explanation:
      'A barriga é a via expressa do corpo: a insulina cai no sangue mais depressa aqui do que em qualquer outro lugar, por isso é o ponto da insulina das refeições (a rápida e a ultrarrápida). Aplique nas laterais, a uns 3 cm do umbigo, o equivalente a dois ou três dedos. A cada picada, troque de quadrante e fique pelo menos 1 cm longe do ponto anterior.'
  },
  {
    id: 'coxas',
    name: 'Coxas',
    officialName: 'Face externa da coxa',
    viewSide: 'frente',
    speed: 'Lenta',
    speedLevel: 'lenta',
    color: '#EAB308',
    tagColor: '#FACC15',
    bgRgba: 'rgba(234, 179, 8, 0.16)',
    explanation:
      'A coxa segura a insulina por mais tempo, então combina com as insulinas lentas, como NPH, glargina e degludeca. Use a frente e a lateral de fora, na faixa do meio da coxa. Vá variando os pontos em linha ou em zigue-zague pela lateral, sem bater sempre no mesmo lugar.'
  },
  {
    id: 'bracos',
    name: 'Braços',
    officialName: 'Face posterior do braço',
    viewSide: 'costas',
    speed: 'Rápida',
    speedLevel: 'rapida',
    color: '#3B82F6',
    tagColor: '#60A5FA',
    bgRgba: 'rgba(59, 130, 246, 0.16)',
    explanation:
      'Na parte de trás do braço, entre 3 e 4 dedos abaixo do ombro e um pouco acima do cotovelo, a absorção é rápida. Serve para as insulinas rápidas, nos bolus intermediários. Vale alternar entre o braço direito e o esquerdo.'
  },
  {
    id: 'nadegas',
    name: 'Nádegas',
    officialName: 'Quadrante superior externo',
    viewSide: 'costas',
    speed: 'Média a lenta',
    speedLevel: 'media',
    color: '#10B981',
    tagColor: '#34D399',
    bgRgba: 'rgba(16, 185, 129, 0.16)',
    explanation:
      'Na parte de cima e de fora do glúteo, a absorção vai de média a lenta, e a região é menos sensível e dói menos. Combina com a insulina basal, a noturna. Também é ótima para dar uma folga à barriga e evitar nódulos.'
  }
];

interface HumanBodyMapProps {
  onSelectZone?: (zone: ZoneData | null) => void;
}

export const HumanBodyMap: React.FC<HumanBodyMapProps> = ({ onSelectZone }) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('abdomen');
  const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'frente' | 'costas'>('frente');

  const activeZone = MS_APPLICATION_ZONES.find(z => z.id === (hoveredZoneId || selectedZoneId)) || MS_APPLICATION_ZONES[0];

  const handleZoneSelect = (zoneId: string) => {
    setSelectedZoneId(zoneId);
    const z = MS_APPLICATION_ZONES.find(item => item.id === zoneId) || null;
    if (z && z.viewSide !== currentView) setCurrentView(z.viewSide);
    if (onSelectZone) onSelectZone(z);
  };

  const isZoneActive = (zoneId: string) => (hoveredZoneId === zoneId || selectedZoneId === zoneId);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topTitle}>Onde aplicar a insulina</Text>
        <View style={styles.viewToggleGroup}>
          <TouchableOpacity
            style={[styles.viewToggleBtn, currentView === 'frente' && styles.viewToggleBtnActive]}
            onPress={() => {
              setCurrentView('frente');
              if (selectedZoneId === 'nadegas' || selectedZoneId === 'bracos') setSelectedZoneId('abdomen');
            }}
          >
            <Text style={[styles.viewToggleText, currentView === 'frente' && styles.viewToggleTextActive]}>Frente</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.viewToggleBtn, currentView === 'costas' && styles.viewToggleBtnActive]}
            onPress={() => {
              setCurrentView('costas');
              if (selectedZoneId === 'abdomen' || selectedZoneId === 'coxas') setSelectedZoneId('nadegas');
            }}
          >
            <Text style={[styles.viewToggleText, currentView === 'costas' && styles.viewToggleTextActive]}>Costas</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.layoutRow}>
        <View style={styles.humanStage}>
          <View style={styles.svgWrapper}>
            <CartoonBody view={currentView} isActive={isZoneActive} onSelect={handleZoneSelect} onHover={setHoveredZoneId} />
          </View>
        </View>

        <View style={styles.specsColumn}>
          <View style={styles.zonesSection}>
            <Text style={styles.columnSectionLabel}>Escolha a região</Text>
            <View style={styles.zonesGrid}>
              {MS_APPLICATION_ZONES.map((zone) => {
                const isActive = zone.id === activeZone.id;
                return (
                  <TouchableOpacity
                    key={zone.id}
                    style={[styles.zoneItemCard, isActive && { backgroundColor: zone.bgRgba, borderColor: zone.color, borderWidth: 3 }]}
                    onPress={() => handleZoneSelect(zone.id)}
                  >
                    <View style={[styles.zoneDot, { backgroundColor: zone.color }]} />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.zoneItemTitle, isActive && { color: '#FFFFFF', fontWeight: 'bold' }]}>{zone.name}</Text>
                      <Text style={[styles.zoneItemSubtitle, isActive && { color: zone.tagColor }]}>{zone.speed}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.talkRow}>
            <img
              src="/characters/pancras.jpg"
              alt="Pancras"
              style={{ width: 46, height: 46, borderRadius: 23, objectFit: 'cover', objectPosition: '50% 15%', border: '3px solid #0A1020', flexShrink: 0, marginTop: 10 }}
            />
            <View style={[styles.bubble, { boxShadow: '5px 5px 0px ' + activeZone.color }]}>
              <View style={styles.bubbleTail} />
              <View style={styles.bubbleHead}>
                <Text style={styles.bubbleTitle}>{activeZone.name}</Text>
                <View style={[styles.speedChip, { backgroundColor: activeZone.color }]}>
                  <Text style={styles.speedChipText}>Absorção {activeZone.speed.toLowerCase()}</Text>
                </View>
              </View>
              <Text style={styles.bubbleSub}>{activeZone.officialName}</Text>
              <Text style={styles.bubbleText}>{activeZone.explanation}</Text>
            </View>
          </View>

          <Text style={styles.speedTip}>
            Pra decorar, da absorção mais rápida para a mais lenta: <Text style={{ color: '#F87171' }}>barriga</Text>, <Text style={{ color: '#60A5FA' }}>braços</Text>, <Text style={{ color: '#34D399' }}>nádegas</Text> e <Text style={{ color: '#FACC15' }}>coxas</Text>.
          </Text>
        </View>
      </View>

      <Text style={styles.source}>Locais de aplicação conforme as diretrizes da SBD e do Ministério da Saúde.</Text>
    </View>
  );
};

export default HumanBodyMap;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 2,
    boxShadow: '3px 3px 0px rgba(96, 165, 250, 0.35)',
    borderColor: 'rgba(255, 255, 255, 0.28)',
  },
  topBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  msBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 16,
    borderWidth: 2,
    boxShadow: '3px 3px 0px rgba(96, 165, 250, 0.35)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
  },
  msBadgeText: {
    color: '#38BDF8',
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  viewToggleGroup: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 3,
    borderRadius: 10,
    borderWidth: 2,
    boxShadow: '3px 3px 0px rgba(96, 165, 250, 0.35)',
    borderColor: 'rgba(255, 255, 255, 0.28)',
  },
  viewToggleBtn: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 7,
  },
  viewToggleBtnActive: {
    backgroundColor: '#2563EB',
  },
  viewToggleText: {
    color: '#94A3B8',
    fontSize: 11.5,
    fontWeight: '600',
  },
  viewToggleTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  layoutRow: {
    flexDirection: Platform.OS === 'web' && (typeof window !== 'undefined' && window.innerWidth > 768) ? 'row' : 'column',
    gap: 16,
    alignItems: 'stretch',
  },
  humanStage: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    borderRadius: 16,
    padding: 12,
    borderWidth: 2,
    boxShadow: '3px 3px 0px rgba(96, 165, 250, 0.35)',
    borderColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 430,
  },
  svgWrapper: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    justifyContent: 'center',
  },
  specsColumn: {
    flex: 1.15,
    justifyContent: 'space-between',
    gap: 12,
  },
  columnSectionLabel: {
    fontFamily: '"Bangers", "Comic Neue", sans-serif',
    color: '#E2E8F0',
    fontSize: 18,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  zonesSection: {
    gap: 4,
  },
  zonesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  zoneItemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 2,
    boxShadow: '3px 3px 0px rgba(96, 165, 250, 0.35)',
    borderColor: 'rgba(255, 255, 255, 0.28)',
    flexBasis: '48%',
    flexGrow: 1,
  },
  zoneDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  zoneItemTitle: {
    color: '#CBD5E1',
    fontSize: 12.5,
    fontWeight: '600',
  },
  zoneItemSubtitle: {
    color: '#64748B',
    fontSize: 10.5,
    marginTop: 1,
  },
  topTitle: {
    fontFamily: '"Bangers", "Comic Neue", sans-serif',
    fontSize: 24,
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  talkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  bubble: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    borderWidth: 3,
    borderColor: '#0A1020',
    padding: 14,
  },
  bubbleTail: {
    position: 'absolute',
    left: -11,
    top: 18,
    width: 16,
    height: 16,
    backgroundColor: '#F8FAFC',
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderColor: '#0A1020',
    transform: [{ rotate: '45deg' }],
  },
  bubbleHead: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  bubbleTitle: {
    fontFamily: '"Bangers", "Comic Neue", sans-serif',
    fontSize: 28,
    color: '#0A1020',
    letterSpacing: 0.5,
  },
  speedChip: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#0A1020',
  },
  speedChipText: {
    fontFamily: '"Bangers", "Comic Neue", sans-serif',
    fontSize: 15,
    color: '#0A1020',
    letterSpacing: 0.5,
  },
  bubbleSub: {
    fontSize: 12.5,
    color: '#4A4A6A',
    marginTop: 2,
    marginBottom: 8,
  },
  bubbleText: {
    fontSize: 14.5,
    lineHeight: 21,
    color: '#0A1020',
  },
  speedTip: {
    fontSize: 13,
    lineHeight: 19,
    color: '#CBD5E1',
  },
  source: {
    fontSize: 11.5,
    color: '#94A3B8',
    marginTop: 14,
  },
});
