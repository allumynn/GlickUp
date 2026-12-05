
import React from 'react';
import { 
  View, 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  Platform 
} from 'react-native';
import { CartoonIcon, CartoonIconName } from './CartoonIcons';
import { Page } from '../types';

export interface NavigationProps {
  activeSection: Page;
  setActiveSection: (page: Page) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: Page.Home, icon: 'home' as CartoonIconName, label: 'Início' },
    { id: Page.Physiology, icon: 'pancreas' as CartoonIconName, label: 'Fisio' },
    { id: Page.Insulin, icon: 'drop' as CartoonIconName, label: 'Insulina' },
    { id: Page.Carbs, icon: 'apple' as CartoonIconName, label: 'Carbs' },
    { id: Page.SOS, icon: 'sos' as CartoonIconName, label: 'S.O.S' },
    { id: Page.Chatbot, icon: 'chat' as CartoonIconName, label: 'Pancras' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => setActiveSection(item.id)}
              style={[styles.tabItem, isActive && styles.activeTabItem]}
            >
              <CartoonIcon name={item.icon} size={26} muted={!isActive} />
              <Text style={[styles.label, isActive && styles.activeLabel]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 30,
    padding: 8,
    borderWidth: 2,
    boxShadow: '3px 3px 0px rgba(96, 165, 250, 0.35)',
    borderColor: 'rgba(255, 255, 255, 0.28)',
    width: '100%',
    maxWidth: 500,
    justifyContent: 'space-around',
    ...Platform.select({
      web: {
        backdropFilter: 'blur(20px)',
      }
    })
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 20,
    flex: 1,
  },
  activeTabItem: {
    backgroundColor: 'rgba(0, 122, 255, 0.5)',
  },
  label: {
    fontSize: 10,
    marginTop: 4,
    color: '#64748B',
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  activeLabel: {
    color: '#FFFFFF',
  },
});

export default Navigation;
