// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   FlatList,
//   Dimensions,
//   Modal
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// // import ImageViewer from 'react-native-image-zoom-viewer';

// const { width } = Dimensions.get('window');

// const galleryImages = [
//   {
//     id: '1',
//     type: 'image',
//     uri: require('../assets/Logo.png'),
//     title: 'Golden Temple',
//     likes: 245,
//     comments: 32,
//   },
//   {
//     id: '2',
//     type: 'image',
//     uri: require('../assets/Logo.png'),
//     title: 'Kedarnath Temple',
//     likes: 189,
//     comments: 21,
//   },
//   {
//     id: '3',
//     type: 'image',
//     uri: require('../assets/Logo.png'),
//     title: 'Meenakshi Temple',
//     likes: 312,
//     comments: 45,
//   },
//   {
//     id: '4',
//     type: 'video',
//  uri: require('../assets/Logo.png'),
//      title: 'Evening Aarti',
//     likes: 456,
//     comments: 67,
//     duration: '2:30',
//   },
//   {
//     id: '5',
//     type: 'image',
//  uri: require('../assets/Logo.png'),    title: 'Diwali Celebration',
//     likes: 567,
//     comments: 89,
//   },
//   {
//     id: '6',
//     type: 'image',
//  uri: require('../assets/Logo.png'),    title: 'Holi Festival',
//     likes: 432,
//     comments: 54,
//   },
//   {
//     id: '7',
//     type: 'video',
//  uri: require('../assets/Logo.png'),    title: 'Morning Puja',
//     likes: 321,
//     comments: 43,
//     duration: '1:45',
//   },
//   {
//     id: '8',
//     type: 'image',
//     uri: require('../assets/Logo.pngu'),
//     title: 'Rameshwaram',
//     likes: 278,
//     comments: 38,
//   },
// ];

// const albums = [
//   { id: '1', name: 'Temples', count: 45, cover: require('../assets/Logo.png') },
//   { id: '2', name: 'Festivals', count: 32, cover: require('../assets/Logo.png') },
//   { id: '3', name: 'Aartis', count: 28, cover: require('../assets/Logo.png') },
//   { id: '4', name: 'Pujas', count: 19, cover: require('../assets/Logo.png') },
// ];

// export default function GalleryScreen() {
//   const [selectedTab, setSelectedTab] = useState('photos');
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [showImageViewer, setShowImageViewer] = useState(false);
//   const [selectedAlbum, setSelectedAlbum] = useState(null);

//   const openImageViewer = (index) => {
//     setSelectedImage(index);
//     setShowImageViewer(true);
//   };

//   const renderImageItem = ({ item, index }) => (
//     <TouchableOpacity 
//       style={styles.imageContainer}
//       onPress={() => openImageViewer(index)}
//     >
//       <Image source={item.uri} style={styles.image} />
      
//       {item.type === 'video' && (
//         <View style={styles.videoOverlay}>
//           <Icon name="play-circle" size={40} color="#fff" />
//           <Text style={styles.duration}>{item.duration}</Text>
//         </View>
//       )}
      
//       <View style={styles.imageInfo}>
//         <Text style={styles.imageTitle} numberOfLines={1}>{item.title}</Text>
//         <View style={styles.imageStats}>
//           <View style={styles.stat}>
//             <Icon name="heart" size={14} color="#FF6B6B" />
//             <Text style={styles.statText}>{item.likes}</Text>
//           </View>
//           <View style={styles.stat}>
//             <Icon name="chatbubble" size={14} color="#666" />
//             <Text style={styles.statText}>{item.comments}</Text>
//           </View>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//   const renderAlbumItem = ({ item }) => (
//     <TouchableOpacity 
//       style={styles.albumCard}
//       onPress={() => setSelectedAlbum(item)}
//     >
//       <Image source={item.cover} style={styles.albumCover} />
//       <View style={styles.albumInfo}>
//         <Text style={styles.albumName}>{item.name}</Text>
//         <Text style={styles.albumCount}>{item.count} photos</Text>
//       </View>
//       <Icon name="chevron-forward" size={20} color="#999" />
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Spiritual Gallery</Text>
//         <TouchableOpacity>
//           <Icon name="add-circle" size={28} color="#FF6B6B" />
//         </TouchableOpacity>
//       </View>

//       {/* Tabs */}
//       <View style={styles.tabContainer}>
//         <TouchableOpacity
//           style={[styles.tab, selectedTab === 'photos' && styles.activeTab]}
//           onPress={() => setSelectedTab('photos')}
//         >
//           <Icon 
//             name="images" 
//             size={20} 
//             color={selectedTab === 'photos' ? '#FF6B6B' : '#666'} 
//           />
//           <Text style={[styles.tabText, selectedTab === 'photos' && styles.activeTabText]}>
//             Photos
//           </Text>
//         </TouchableOpacity>
        
//         <TouchableOpacity
//           style={[styles.tab, selectedTab === 'albums' && styles.activeTab]}
//           onPress={() => setSelectedTab('albums')}
//         >
//           <Icon 
//             name="albums" 
//             size={20} 
//             color={selectedTab === 'albums' ? '#FF6B6B' : '#666'} 
//           />
//           <Text style={[styles.tabText, selectedTab === 'albums' && styles.activeTabText]}>
//             Albums
//           </Text>
//         </TouchableOpacity>
        
//         <TouchableOpacity
//           style={[styles.tab, selectedTab === 'videos' && styles.activeTab]}
//           onPress={() => setSelectedTab('videos')}
//         >
//           <Icon 
//             name="videocam" 
//             size={20} 
//             color={selectedTab === 'videos' ? '#FF6B6B' : '#666'} 
//           />
//           <Text style={[styles.tabText, selectedTab === 'videos' && styles.activeTabText]}>
//             Videos
//           </Text>
//         </TouchableOpacity>
//       </View>

//       <ScrollView>
//         {selectedTab === 'photos' && (
//           <>
//             {/* Featured Photos */}
//             <View style={styles.section}>
//               <View style={styles.sectionHeader}>
//                 <Text style={styles.sectionTitle}>Featured Photos</Text>
//                 <TouchableOpacity>
//                   <Text style={styles.seeAll}>See All</Text>
//                 </TouchableOpacity>
//               </View>
              
//               <View style={styles.featuredContainer}>
//                 <TouchableOpacity style={styles.featuredMain}>
//                   <Image 
//                     source={require('../../assets/gallery/featured1.jpg')}
//                     style={styles.featuredMainImage}
//                   />
//                   <View style={styles.featuredMainOverlay}>
//                     <Text style={styles.featuredMainTitle}>Temple Architecture</Text>
//                     <Text style={styles.featuredMainSubtitle}>45 photos</Text>
//                   </View>
//                 </TouchableOpacity>
                
//                 <View style={styles.featuredSide}>
//                   <TouchableOpacity style={styles.featuredSmall}>
//                     <Image 
//                       source={require('../../assets/gallery/featured2.jpg')}
//                       style={styles.featuredSmallImage}
//                     />
//                     <Text style={styles.featuredSmallTitle}>Festivals</Text>
//                   </TouchableOpacity>
                  
//                   <TouchableOpacity style={styles.featuredSmall}>
//                     <Image 
//                       source={require('../../assets/gallery/featured3.jpg')}
//                       style={styles.featuredSmallImage}
//                     />
//                     <Text style={styles.featuredSmallTitle}>Aartis</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             </View>

//             {/* All Photos Grid */}
//             <View style={styles.section}>
//               <Text style={styles.sectionTitle}>All Photos</Text>
//               <FlatList
//                 data={galleryImages}
//                 renderItem={renderImageItem}
//                 keyExtractor={(item) => item.id}
//                 numColumns={2}
//                 scrollEnabled={false}
//                 columnWrapperStyle={styles.gridRow}
//               />
//             </View>
//           </>
//         )}

//         {selectedTab === 'albums' && (
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Photo Albums</Text>
//             <FlatList
//               data={albums}
//               renderItem={renderAlbumItem}
//               keyExtractor={(item) => item.id}
//               scrollEnabled={false}
//             />
//           </View>
//         )}

//         {selectedTab === 'videos' && (
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Spiritual Videos</Text>
//             <FlatList
//               data={galleryImages.filter(item => item.type === 'video')}
//               renderItem={renderImageItem}
//               keyExtractor={(item) => item.id}
//               numColumns={2}
//               scrollEnabled={false}
//               columnWrapperStyle={styles.gridRow}
//             />
//           </View>
//         )}

//         {/* Upload Section */}
//         <View style={styles.uploadSection}>
//           <Icon name="cloud-upload" size={50} color="#FF6B6B" />
//           <Text style={styles.uploadTitle}>Share Your Photos</Text>
//           <Text style={styles.uploadDescription}>
//             Upload photos from temple visits and spiritual events
//           </Text>
//           <TouchableOpacity style={styles.uploadButton}>
//             <Text style={styles.uploadButtonText}>Upload Now</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>

//       {/* Image Viewer Modal */}
//       <Modal visible={showImageViewer} transparent={true}>
//         <ImageViewer
//           imageUrls={galleryImages.map(img => ({ url: '', props: { source: img.uri } }))}
//           index={selectedImage}
//           onSwipeDown={() => setShowImageViewer(false)}
//           enableSwipeDown={true}
//           backgroundColor="#000"
//           renderHeader={() => (
//             <TouchableOpacity 
//               style={styles.closeButton}
//               onPress={() => setShowImageViewer(false)}
//             >
//               <Icon name="close" size={30} color="#fff" />
//             </TouchableOpacity>
//           )}
//         />
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f8f9fa',
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingTop: 50,
//     paddingHorizontal: 20,
//     paddingBottom: 15,
//     backgroundColor: '#fff',
//   },
//   headerTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#FF6B6B',
//   },
//   tabContainer: {
//     flexDirection: 'row',
//     backgroundColor: '#fff',
//     marginHorizontal: 15,
//     borderRadius: 10,
//     marginBottom: 20,
//     padding: 5,
//   },
//   tab: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 12,
//     borderRadius: 8,
//   },
//   activeTab: {
//     backgroundColor: '#fff0f0',
//   },
//   tabText: {
//     fontSize: 14,
//     color: '#666',
//     fontWeight: '500',
//     marginLeft: 5,
//   },
//   activeTabText: {
//     color: '#FF6B6B',
//     fontWeight: 'bold',
//   },
//   section: {
//     backgroundColor: '#fff',
//     marginHorizontal: 15,
//     marginBottom: 15,
//     borderRadius: 15,
//     padding: 20,
//   },
//   sectionHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 15,
//   },
//   seeAll: {
//     color: '#FF6B6B',
//     fontSize: 14,
//   },
//   featuredContainer: {
//     flexDirection: 'row',
//     height: 200,
//     marginBottom: 15,
//   },
//   featuredMain: {
//     flex: 2,
//     marginRight: 10,
//     borderRadius: 10,
//     overflow: 'hidden',
//     position: 'relative',
//   },
//   featuredMainImage: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'cover',
//   },
//   featuredMainOverlay: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: 'rgba(0,0,0,0.6)',
//     padding: 15,
//   },
//   featuredMainTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#fff',
//     marginBottom: 5,
//   },
//   featuredMainSubtitle: {
//     fontSize: 14,
//     color: '#fff',
//     opacity: 0.9,
//   },
//   featuredSide: {
//     flex: 1,
//   },
//   featuredSmall: {
//     flex: 1,
//     borderRadius: 10,
//     overflow: 'hidden',
//     marginBottom: 10,
//     position: 'relative',
//   },
//   featuredSmallImage: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'cover',
//   },
//   featuredSmallTitle: {
//     position: 'absolute',
//     bottom: 10,
//     left: 10,
//     color: '#fff',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
//   gridRow: {
//     justifyContent: 'space-between',
//   },
//   imageContainer: {
//     width: (width - 60) / 2,
//     marginBottom: 15,
//     borderRadius: 10,
//     overflow: 'hidden',
//     backgroundColor: '#fff',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   image: {
//     width: '100%',
//     height: 150,
//     resizeMode: 'cover',
//   },
//   videoOverlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(0,0,0,0.3)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   duration: {
//     color: '#fff',
//     fontSize: 12,
//     marginTop: 5,
//   },
//   imageInfo: {
//     padding: 10,
//   },
//   imageTitle: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 8,
//   },
//   imageStats: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   stat: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   statText: {
//     marginLeft: 5,
//     fontSize: 12,
//     color: '#666',
//   },
//   albumCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   albumCover: {
//     width: 60,
//     height: 60,
//     borderRadius: 10,
//     marginRight: 15,
//   },
//   albumInfo: {
//     flex: 1,
//   },
//   albumName: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 5,
//   },
//   albumCount: {
//     fontSize: 14,
//     color: '#666',
//   },
//   uploadSection: {
//     backgroundColor: '#FF6B6B',
//     margin: 15,
//     marginBottom: 30,
//     borderRadius: 15,
//     padding: 30,
//     alignItems: 'center',
//   },
//   uploadTitle: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#fff',
//     marginTop: 20,
//     marginBottom: 10,
//   },
//   uploadDescription: {
//     fontSize: 16,
//     color: '#fff',
//     opacity: 0.9,
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   uploadButton: {
//     backgroundColor: '#fff',
//     paddingHorizontal: 30,
//     paddingVertical: 12,
//     borderRadius: 25,
//   },
//   uploadButtonText: {
//     color: '#FF6B6B',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   closeButton: {
//     position: 'absolute',
//     top: 50,
//     right: 20,
//     zIndex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });