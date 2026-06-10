import React from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { Diary } from '@/types/plant';

interface DiaryItemProps {
  diary: Diary;
  onClick?: () => void;
}

const DiaryItem: React.FC<DiaryItemProps> = ({ diary, onClick }) => {
  const typeMap: Record<string, { icon: string; text: string; color: string }> = {
    water: { icon: '💧', text: '浇水', color: '#2196F3' },
    fertilizer: { icon: '🌿', text: '施肥', color: '#8BC34A' },
    prune: { icon: '✂️', text: '修剪', color: '#FF9800' },
    photo: { icon: '📷', text: '拍照', color: '#E91E63' },
    note: { icon: '📝', text: '记录', color: '#9C27B0' }
  };

  const typeInfo = typeMap[diary.type] || typeMap.note;

  return (
    <View className={styles.item} onClick={onClick}>
      <View className={styles.timeline}>
        <View className={styles.dot} style={{ backgroundColor: typeInfo.color }} />
        <View className={styles.line} />
      </View>
      <View className={styles.content}>
        <View className={styles.header}>
          <View className={styles.typeTag} style={{ backgroundColor: typeInfo.color + '20', color: typeInfo.color }}>
            <Text>{typeInfo.icon} {typeInfo.text}</Text>
          </View>
          <Text className={styles.date}>{diary.date}</Text>
        </View>
        <Text className={styles.contentText}>{diary.content}</Text>
        {diary.images.length > 0 && (
          <ScrollView className={styles.imageScroll} scrollX enable-flex>
            {diary.images.map((img, idx) => (
              <Image key={idx} className={styles.diaryImage} src={img} mode="aspectFill" />
            ))}
          </ScrollView>
        )}
      </View>
    </View>
  );
};

export default DiaryItem;
