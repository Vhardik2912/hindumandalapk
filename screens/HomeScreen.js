import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { DrawerActions } from '@react-navigation/native';

const { width: windowWidth } = Dimensions.get('window');

/* ===== SLIDER DATA ===== */
const sliderData = [
  {
    id: '1',
    title: 'Taste the Real Refreshment',
    image: require('../assets/Revin Lead.png'),
  },
  {
    id: '2',
    title: 'Powerful Clean, Every Wash',
    image: require('../assets/Rainbow Lead.png'),
  },
  {
    id: '3',
    title: 'Smart Security Made Simple',
    image: require('../assets/CnC Lead.png'),
  },
];

// Slider dimensions
const SLIDER_WIDTH = windowWidth - 30; // width minus margins
const ITEM_WIDTH = SLIDER_WIDTH;

export default function HomeScreen({ navigation }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const flatListRef = useRef(null);
  const intervalRef = useRef(null);

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  // Auto slide functionality
  useEffect(() => {
    const startAutoSlide = () => {
      intervalRef.current = setInterval(() => {
        let nextIndex = activeSlide + 1;
        
        if (nextIndex >= sliderData.length) {
          nextIndex = 0;
        }
        
        setActiveSlide(nextIndex);
        
        // Scroll to the next slide
        if (flatListRef.current) {
          flatListRef.current.scrollToOffset({
            offset: nextIndex * ITEM_WIDTH,
            animated: true,
          });
        }
      }, 3000); // 3 seconds interval
    };

    startAutoSlide();

    // Cleanup interval on component unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [activeSlide]);

  const categories = [
    { id: '1', title: 'Events', icon: 'calendar' },
    { id: '2', title: 'Donations', icon: 'heart' },
    { id: '3', title: 'To Do List', icon: 'checkmark-circle' },
    { id: '4', title: 'Reminders', icon: 'alarm' },
  ];

  // Handle manual scroll
  const handleScroll = (event) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffset / ITEM_WIDTH);
    
    if (currentIndex !== activeSlide) {
      setActiveSlide(currentIndex);
    }
    
    // Reset the interval when user manually scrolls
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        let nextIndex = currentIndex + 1;
        
        if (nextIndex >= sliderData.length) {
          nextIndex = 0;
        }
        
        setActiveSlide(nextIndex);
        
        if (flatListRef.current) {
          flatListRef.current.scrollToOffset({
            offset: nextIndex * ITEM_WIDTH,
            animated: true,
          });
        }
      }, 3000);
    }
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.slide}>
        <Image source={item.image} style={styles.sliderImage} />
        <View style={styles.sliderOverlay}>
          <Text style={styles.sliderText}>{item.title}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* ===== HEADER ===== */}
      <LinearGradient colors={['#BEE9FF', '#EAF7FF']} style={styles.header}>
        <View style={styles.headerTop}>
          {/* <TouchableOpacity onPress={openDrawer}>
            <Icon name="grid-outline" size={26} color="#000" />
          </TouchableOpacity> */}

          <Text style={styles.headerTitle}>Congo Hindu Mandal</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('ProfileScreen')}
          >
            <Image
              source={require('../assets/image-copy.png')}
              style={styles.profileImage}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.hello}>Hi Hv,</Text>
        <Text style={styles.goodMorning}>Good Morning!</Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ===== IMAGE SLIDER ===== */}
        <View style={styles.sliderWrapper}>
          <FlatList
            ref={flatListRef}
            data={sliderData}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            onScroll={handleScroll}
            onMomentumScrollEnd={(event) => {
              const contentOffset = event.nativeEvent.contentOffset.x;
              const index = Math.round(contentOffset / ITEM_WIDTH);
              setActiveSlide(index);
            }}
            renderItem={renderItem}
            snapToInterval={ITEM_WIDTH}
            snapToAlignment="start"
            decelerationRate="fast"
            getItemLayout={(data, index) => ({
              length: ITEM_WIDTH,
              offset: ITEM_WIDTH * index,
              index,
            })}
          />

          {/* DOTS */}
          <View style={styles.dotsContainer}>
            {sliderData.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  activeSlide === index && styles.activeDot,
                ]}
              />
            ))}
          </View>
        </View>

        {/* ===== EXPLORE ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explore</Text>

          <View style={styles.grid}>
            {categories.map((item) => (
              <TouchableOpacity key={item.id} style={styles.gridItem}>
                <View style={styles.gridIcon}>
                  <Icon name={item.icon} size={24} color="#007AFF" />
                </View>
                <Text style={styles.gridText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ===== WHAT'S NEW ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What's New?</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Image
              source={require('../assets/image-copy.png')}
              style={styles.newsImage}
            />
            <Image
              source={require('../assets/image.png')}
              style={styles.newsImage}
            />
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

/* ===== STYLES ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6FBFF',
  },

  /* HEADER */
  header: {
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  profileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  hello: {
    marginTop: 15,
    fontSize: 16,
    color: '#333',
  },
  goodMorning: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
  },

  /* SLIDER */
  sliderWrapper: {
    marginTop: -20,
    marginHorizontal: 15,
    backgroundColor: '#EAF7FF',
    borderRadius: 20,
    paddingVertical: 15,
  },
  slide: {
    width: ITEM_WIDTH,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    marginHorizontal: 0, // Changed from 5 to 0
  },
  sliderImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  sliderOverlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 15,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  sliderText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#BFDFFF',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#007AFF',
    width: 16,
  },

  /* SECTION */
  section: {
    marginTop: 20,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 15,
    color: '#000',
  },

  /* GRID */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 15,
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  gridIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#EAF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  gridText: {
    fontSize: 14,
    fontWeight: '500',
  },

  /* NEWS */
  newsImage: {
    width: 220,
    height: 130,
    borderRadius: 15,
    marginRight: 15,
  },
});