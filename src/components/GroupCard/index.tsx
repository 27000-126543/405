import React from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { GroupBuy } from '@/types/community';

interface GroupCardProps {
  groupBuy: GroupBuy;
  onJoin?: () => void;
  onClick?: () => void;
}

const GroupCard: React.FC<GroupCardProps> = ({ groupBuy, onJoin, onClick }) => {
  const progress = Math.min((groupBuy.currentCount / groupBuy.minCount) * 100, 100);
  const statusMap: Record<string, { text: string; color: string }> = {
    ongoing: { text: '进行中', color: '#4CAF50' },
    success: { text: '已成团', color: '#2196F3' },
    failed: { text: '未成功', color: '#F44336' }
  };

  const statusInfo = statusMap[groupBuy.status] || statusMap.ongoing;

  return (
    <View className={styles.card} onClick={onClick}>
      <Image className={styles.image} src={groupBuy.image} mode="aspectFill" />
      <View className={styles.content}>
        <View className={styles.header}>
          <Text className={styles.title}>{groupBuy.title}</Text>
          <View className={styles.statusTag} style={{ backgroundColor: statusInfo.color + '20', color: statusInfo.color }}>
            <Text>{statusInfo.text}</Text>
          </View>
        </View>
        <Text className={styles.desc}>{groupBuy.description}</Text>

        <View className={styles.priceRow}>
          <View className={styles.priceInfo}>
            <Text className={styles.groupPrice}>¥{groupBuy.groupPrice}</Text>
            <Text className={styles.originalPrice}>¥{groupBuy.originalPrice}</Text>
          </View>
          <Text className={styles.sponsor}>团长：{groupBuy.sponsor}</Text>
        </View>

        <View className={styles.progressSection}>
          <View className={styles.progressBar}>
            <View className={styles.progressFill} style={{ width: `${progress}%` }} />
          </View>
          <View className={styles.progressInfo}>
            <Text className={styles.progressText}>
              已参团 {groupBuy.currentCount}/{groupBuy.minCount} 人
            </Text>
            <Text className={styles.endTime}>
              截止 {groupBuy.endTime}
            </Text>
          </View>
        </View>

        {groupBuy.status === 'ongoing' && onJoin && (
          <Button
            className={styles.joinBtn}
            onClick={(e) => {
              e.stopPropagation();
              onJoin();
            }}
          >
            <Text>立即参团</Text>
          </Button>
        )}
      </View>
    </View>
  );
};

export default GroupCard;
