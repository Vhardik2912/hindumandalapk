import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  Image,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { Video } from 'expo-av';
import Icon from 'react-native-vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { height: windowHeight, width } = Dimensions.get('window');

const reelsData = [
  {
    id: '1',
    video: require('../assets/Rainbow-4 feb.mp4'),
    user: 'Shiv Kesriya',
    caption: 'Sed hendrerit luctus lectus vel sagittis.',
    likes: '1.6K',
    comments: '1K',
    music: 'Original Audio',
  },
  {
    id: '2',
    video: require('../assets/Revin-4 feb.mp4'),
    user: 'Shiv Kesriya',
    caption: 'Sed hendrerit luctus lectus vel sagittis.',
    likes: '1.6K',
    comments: '1K',
    music: 'Original Audio',
  },
];

export default function ReelScreen() {
  const insets = useSafeAreaInsets();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRefs = useRef([]);

  useFocusEffect(
    useCallback(() => {
      const video = videoRefs.current[activeIndex];
      if (video) video.playAsync();

      return () => {
        videoRefs.current.forEach(ref => {
          if (ref) ref.pauseAsync();
        });
      };
    }, [activeIndex])
  );

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (!viewableItems.length) return;

    const index = viewableItems[0].index;
    setActiveIndex(index);
    setPaused(false);

    videoRefs.current.forEach((ref, i) => {
      if (!ref) return;
      i === index ? ref.playAsync() : ref.pauseAsync();
    });
  }, []);

  const togglePlayPause = async index => {
    if (index !== activeIndex) return;

    const video = videoRefs.current[index];
    if (!video) return;

    paused ? await video.playAsync() : await video.pauseAsync();
    setPaused(!paused);
  };

  const renderItem = ({ item, index }) => (
    <TouchableOpacity 
      activeOpacity={1}
      style={styles.reelContainer}
      onPress={() => togglePlayPause(index)}
    >
      {/* VIDEO BACKGROUND */}
      <Video
        ref={ref => (videoRefs.current[index] = ref)}
        source={item.video}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
        isLooping
        shouldPlay={index === activeIndex && !paused}
        useNativeControls={false}
      />

      {/* DARK OVERLAY FOR BETTER TEXT READABILITY */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.3)']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* PAUSE ICON */}
      {paused && index === activeIndex && (
        <View style={styles.playIcon}>
          <Icon name="play-circle" size={80} color="rgba(255,255,255,0.9)" />
        </View>
      )}

      {/* TOP HEADER - SIMPLE & CLEAN */}
      <View style={[styles.topHeader, { top: insets.top }]}>
        <Text style={styles.reelsText}>Reels</Text>
      </View>

      {/* RIGHT ACTION BUTTONS */}
      <View style={[styles.rightActions, { bottom: insets.bottom + 120 }]}>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="heart-outline" size={32} color="#fff" />
          <Text style={styles.actionCount}>{item.likes}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="chatbubble-outline" size={30} color="#fff" />
          <Text style={styles.actionCount}>{item.comments}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="paper-plane-outline" size={30} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="ellipsis-horizontal" size={30} color="#fff" />
        </TouchableOpacity>

        <View style={styles.profileRing}>
          <Image 
            source={{ uri: 'https://i.pravatar.cc/100' }} 
            style={styles.profileImage}
          />
        </View>
      </View>

      {/* BOTTOM CONTENT */}
      <View style={[styles.bottomContent, { bottom: insets.bottom + 20 }]}>
        <View style={styles.userInfo}>
          <Text style={styles.username}>{item.user}</Text>
        </View>

        <Text style={styles.caption}>{item.caption}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="transparent" 
        translucent 
      />
      
      <FlatList
        data={reelsData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ 
          viewAreaCoveragePercentThreshold: 90,
          minimumViewTime: 100 
        }}
        decelerationRate="fast"
        snapToInterval={windowHeight}
        snapToAlignment="start"
        contentContainerStyle={{ paddingBottom: insets.bottom }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000' 
  },
  reelContainer: { 
    width, 
    height: windowHeight,
    position: 'relative'
  },
  playIcon: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -40 }, { translateY: -40 }],
    zIndex: 50,
  },
  
  // Top Header - Clean & Minimal
  topHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 30,
    marginTop: 20,
    paddingTop: 10,
    paddingBottom: 15,
    // backgroundColor: 'rgba(0,0,0,0.2)',
  },
  reelsText: {
    color: '#fff',
    fontSize: 18,
    // marginBottom: 30,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // Right Actions
  rightActions: {
    position: 'absolute',
    right: 16,
    alignItems: 'center',
    gap: 25,
    zIndex: 30,
  },
  actionButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCount: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  profileRing: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  profileImage: {
    width: 34,
    height: 34,
    borderRadius: 17,
  },

  // Bottom Content
  bottomContent: {
    position: 'absolute',
    left: 16,
    marginBottom:95,
    right: 100,
    zIndex: 30,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  username: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  caption: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  },
});