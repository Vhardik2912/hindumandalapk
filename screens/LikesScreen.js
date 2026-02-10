import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function FeedScreen() {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn}>
          <Icon name="add" size={22} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Congo Hindu Mandal</Text>

        <TouchableOpacity style={styles.iconBtn}>
          <Icon name="paper-plane-outline" size={22} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Post */}
        <View style={styles.post}>
          {/* Post Header */}
          <View style={styles.postHeader}>
            <Image
              source={require('../assets/image.png')}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.username}>Shiv Kesriya</Text>
              <Text style={styles.subtitle}>Excepteur sint occaecat</Text>
            </View>
          </View>

          {/* Post Image */}
          <Image
            source={require('../assets/image.png')}
            style={styles.postImage}
          />

          {/* Actions */}
          <View style={styles.actionsRow}>
            <View style={styles.leftActions}>
              <TouchableOpacity onPress={() => setLiked(!liked)}>
                <Icon
                  name={liked ? 'heart' : 'heart-outline'}
                  size={26}
                  color={liked ? '#E53935' : '#000'}
                />
              </TouchableOpacity>

              <TouchableOpacity>
                <Icon name="chatbubble-outline" size={24} />
              </TouchableOpacity>

              <TouchableOpacity>
                <Icon name="paper-plane-outline" size={24} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity>
              <Icon name="bookmark-outline" size={24} />
            </TouchableOpacity>
          </View>

          {/* Likes */}
          <Text style={styles.likes}>157 likes</Text>

          {/* Caption */}
          <Text style={styles.caption}>
            <Text style={styles.username}>Shiv Kesriya </Text>
            Sed hendrerit luctus lectus vel sagittis. Suspendisse aliquet placerat neque, at sollicitudi...
            <Text style={styles.more}> more</Text>
          </Text>

          {/* Date */}
          <Text style={styles.date}>21 Sep, 2020</Text>
        </View>
             <View style={styles.post}>
          {/* Post Header */}
          <View style={styles.postHeader}>
            <Image
              source={require('../assets/image-copy.png')}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.username}>Ganesha </Text>
              <Text style={styles.subtitle}>Excepteur sint occaecat</Text>
            </View>
          </View>

          {/* Post Image */}
          <Image
            source={require('../assets/image-copy.png')}
            style={styles.postImage}
          />

          {/* Actions */}
          <View style={styles.actionsRow}>
            <View style={styles.leftActions}>
              <TouchableOpacity onPress={() => setLiked(!liked)}>
                <Icon
                  name={liked ? 'heart' : 'heart-outline'}
                  size={26}
                  color={liked ? '#E53935' : '#000'}
                />
              </TouchableOpacity>

              <TouchableOpacity>
                <Icon name="chatbubble-outline" size={24} />
              </TouchableOpacity>

              <TouchableOpacity>
                <Icon name="paper-plane-outline" size={24} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity>
              <Icon name="bookmark-outline" size={24} />
            </TouchableOpacity>
          </View>

          {/* Likes */}
          <Text style={styles.likes}>197 likes</Text>

          {/* Caption */}
          <Text style={styles.caption}>
            <Text style={styles.username}>Shiv Kesriya </Text>
            Sed hendrerit luctus lectus vel sagittis. Suspendisse aliquet placerat neque, at sollicitudi...
            <Text style={styles.more}> more</Text>
          </Text>

          {/* Date */}
          <Text style={styles.date}>21 Sep, 2020</Text>
        </View>
      </ScrollView>

    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FBFF',
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  iconBtn: {
    width: 36,
    alignItems: 'center',
  },

  /* Post */
  post: {
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
  },
  username: {
    fontWeight: '600',
    fontSize: 14,
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
  },

  postImage: {
    width: '100%',
    height: 380,
  },

  /* Actions */
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  leftActions: {
    flexDirection: 'row',
    gap: 18,
  },

  likes: {
    fontWeight: '600',
    paddingHorizontal: 12,
    marginBottom: 4,
  },

  caption: {
    paddingHorizontal: 12,
    fontSize: 13,
    lineHeight: 18,
  },
  more: {
    color: '#2563EB',
  },

  date: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    fontSize: 11,
    color: '#777',
  },

  /* Bottom Tab */
  bottomTab: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 64,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  centerBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
