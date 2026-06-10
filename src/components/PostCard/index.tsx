import React, { useState } from 'react';
import { View, Text, Image, Button, ScrollView } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { Post } from '@/types/community';

interface PostCardProps {
  post: Post;
  onLike?: () => void;
  onClick?: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onClick }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likes, setLikes] = useState(post.likes);

  const typeMap: Record<string, { icon: string; text: string; color: string }> = {
    achievement: { icon: '🏆', text: '晒成果', color: '#4CAF50' },
    seed_exchange: { icon: '🌱', text: '换种子', color: '#FF9800' },
    group_buy: { icon: '💰', text: '团购', color: '#2196F3' }
  };

  const typeInfo = typeMap[post.type] || typeMap.achievement;

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
    if (onLike) onLike();
  };

  return (
    <View className={styles.card} onClick={onClick}>
      <View className={styles.header}>
        <Image className={styles.avatar} src={post.userAvatar} mode="aspectFill" />
        <View className={styles.userInfo}>
          <Text className={styles.userName}>{post.userName}</Text>
          <Text className={styles.time}>{post.createdAt}</Text>
        </View>
        <View className={styles.typeTag} style={{ backgroundColor: typeInfo.color + '20', color: typeInfo.color }}>
          <Text>{typeInfo.icon} {typeInfo.text}</Text>
        </View>
      </View>

      <View className={styles.content}>
        <Text className={styles.title}>{post.title}</Text>
        <Text className={styles.desc}>{post.content}</Text>
      </View>

      {post.images.length > 0 && (
        <ScrollView className={styles.imageScroll} scrollX enable-flex>
          {post.images.map((img, idx) => (
            <Image key={idx} className={styles.postImage} src={img} mode="aspectFill" />
          ))}
        </ScrollView>
      )}

      <View className={styles.footer}>
        <Button className={styles.actionBtn} onClick={handleLike}>
          <Text className={classnames(styles.actionIcon, isLiked && styles.liked)}>{isLiked ? '❤️' : '🤍'}</Text>
          <Text className={styles.actionText}>{likes}</Text>
        </Button>
        <View className={styles.actionBtn}>
          <Text className={styles.actionIcon}>💬</Text>
          <Text className={styles.actionText}>{post.comments}</Text>
        </View>
      </View>
    </View>
  );
};

export default PostCard;
